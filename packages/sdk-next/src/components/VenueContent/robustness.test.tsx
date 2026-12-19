import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { VenueContent, type NodeHandlers } from "./index";

/**
 * A handler that throws during a server render does not lose one node: React
 * abandons the server HTML for the whole boundary and re-renders it in the
 * browser, so everything else on the page — structured data included — goes
 * missing from what crawlers see. These tests feed the renderer the malformed
 * nodes stored content actually contains and require that it never throws.
 */
const renderJSON = (nodes: unknown[], components?: NodeHandlers) =>
  renderToStaticMarkup(
    <VenueContent
      content={{ contentJSON: { content: nodes } } as never}
      components={components}
    />,
  );

const renderMarkdown = (markdown: string) =>
  renderToStaticMarkup(<VenueContent content={{ content: markdown } as never} />);

const paragraph = (text: string) => ({
  type: "paragraph",
  content: [{ type: "text", text }],
});

describe("VenueContent iframe handler", () => {
  it.each([
    ["null", null],
    ["undefined", undefined],
    ["empty", ""],
    ["non-string", 42],
  ])("renders nothing for an iframe with a %s src", (_label, src) => {
    const html = renderJSON([
      paragraph("before"),
      { type: "iframe", attrs: { src } },
      paragraph("after"),
    ]);

    expect(html).not.toContain("<iframe");
    expect(html).toContain("before");
    expect(html).toContain("after");
  });

  it("renders nothing for an iframe node with no attrs at all", () => {
    const html = renderJSON([{ type: "iframe" }, paragraph("after")]);

    expect(html).not.toContain("<iframe");
    expect(html).not.toContain("[object Object]");
    expect(html).toContain("after");
  });

  it("still renders an iframe that has a src", () => {
    const html = renderJSON([
      {
        type: "iframe",
        attrs: { src: "https://player.vimeo.com/video/1", width: 640, height: 360 },
      },
    ]);

    expect(html).toContain('src="https://player.vimeo.com/video/1"');
    expect(html).toContain("aspect-ratio:1.7777");
  });

  it("does not emit a NaN aspect ratio for a vimeo embed without dimensions", () => {
    const html = renderJSON([
      { type: "iframe", attrs: { src: "https://player.vimeo.com/video/1" } },
    ]);

    expect(html).toContain("<iframe");
    expect(html).not.toContain("NaN");
  });

  it("renders nothing for a markdown iframe without a src", () => {
    const html = renderMarkdown('before\n\n<iframe width="10"></iframe>\n\nafter');

    expect(html).not.toContain("<iframe");
    expect(html).toContain("after");
  });
});

describe("VenueContent handler audit: malformed nodes never throw", () => {
  it.each([
    ["image with null src", { type: "image", attrs: { src: null, alt: "x" } }],
    ["image with no attrs", { type: "image" }],
    ["img with no src", { type: "img" }],
    ["youtube with no attrs", { type: "youtube" }],
    ["youtube with null src", { type: "youtube", attrs: { src: null } }],
    ["linkCard with no attrs", { type: "linkCard" }],
    ["heading with no attrs", { type: "heading", content: [{ type: "text", text: "h" }] }],
    [
      "link mark with no attrs",
      {
        type: "paragraph",
        content: [{ type: "text", text: "t", marks: [{ type: "link" }] }],
      },
    ],
    ["text with no text", { type: "paragraph", content: [{ type: "text" }] }],
    ["a null node", null],
    ["a non-object node", "stray"],
    ["a null child", { type: "paragraph", content: [null] }],
    ["content that is not an array", { type: "paragraph", content: "oops" }],
  ])("%s", (_label, node) => {
    expect(() => renderJSON([node, paragraph("after")])).not.toThrow();
    expect(renderJSON([node, paragraph("after")])).toContain("after");
  });

  it("renders no link card for a linkCard without an href", () => {
    const html = renderJSON([{ type: "linkCard", attrs: { title: "T" } }]);

    expect(html).not.toContain("<a");
  });

  it("renders a youtube embed from a watch url", () => {
    const html = renderJSON([
      { type: "youtube", attrs: { src: "https://www.youtube.com/watch?v=abc123" } },
    ]);

    expect(html).toContain("https://www.youtube.com/embed/abc123");
  });

  it("still passes malformed nodes to a caller's own handler", () => {
    const html = renderJSON([{ type: "iframe", attrs: { src: null } }], {
      iframe: () => <div className="custom-iframe" />,
    });

    expect(html).toContain("custom-iframe");
  });
});

describe("VenueContent inline image alt text", () => {
  it("uses the alt from an editor-JSON image node", () => {
    const html = renderJSON([
      { type: "image", attrs: { src: "/media/photo.jpg", alt: "A cellist on stage" } },
    ]);

    expect(html).toContain('alt="A cellist on stage"');
    expect(html).not.toContain('alt="image"');
  });

  it("falls back to an altText attr on an editor-JSON image node", () => {
    const html = renderJSON([
      { type: "image", attrs: { src: "photo.jpg", altText: "Stored as altText" } },
    ]);

    expect(html).toContain('alt="Stored as altText"');
  });

  it("uses the alt from a markdown-only body", () => {
    const html = renderMarkdown("Intro\n\n![A cellist on stage](/media/photo.jpg)");

    expect(html).toContain('alt="A cellist on stage"');
    expect(html).not.toContain('alt="image"');
  });

  it("marks an image with no authored alt as decorative, not as 'image'", () => {
    const json = renderJSON([{ type: "image", attrs: { src: "photo.jpg" } }]);
    const markdown = renderMarkdown("![](/media/photo.jpg)");

    for (const html of [json, markdown]) {
      expect(html).toContain('alt=""');
      expect(html).not.toContain('alt="image"');
    }
  });

  it("keeps a caller's image handler in charge", () => {
    const html = renderJSON(
      [{ type: "image", attrs: { src: "photo.jpg", alt: "Real alt" } }],
      {
        image: (props) => (
          <img
            className="custom-image"
            alt={String(props.node.attrs?.alt)}
            src="custom.jpg"
          />
        ),
      },
    );

    expect(html).toContain("custom-image");
    expect(html).toContain('alt="Real alt"');
  });
});
