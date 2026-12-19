/**
 * Reading attributes off stored content nodes without trusting them.
 *
 * Node attrs come from whatever the editor (or an import, or pasted HTML) put
 * there, so a field the renderer needs can be missing, `null`, or the wrong
 * type. A handler that calls a string method on one of those throws during the
 * server render, and React then gives up the server HTML for the whole page and
 * renders it in the browser instead — taking the structured data with it. Every
 * read here is total: it returns a usable value or `undefined`, never throws.
 */
import type { RenderNode } from "./types";

type AttrBag = { readonly [attr: string]: unknown };

const isRecord = (value: unknown): value is AttrBag =>
  typeof value === "object" && value !== null && !Array.isArray(value);

/** A non-blank string, or `undefined` for anything else. */
export const readString = (value: unknown): string | undefined =>
  typeof value === "string" && value.trim() !== "" ? value : undefined;

/** A finite positive number (numeric strings included), or `undefined`. */
export const readPositiveNumber = (value: unknown): number | undefined => {
  const n = typeof value === "string" ? Number(value) : value;
  return typeof n === "number" && Number.isFinite(n) && n > 0 ? n : undefined;
};

/**
 * The attrs a handler should read, whichever shape it was called with.
 *
 * Editor-JSON nodes arrive as `{ node: { attrs } }`; the markdown renderer
 * calls the same handlers with the element's HTML attributes as the props
 * themselves. A JSON node with no attrs yields `{}` — not the props object,
 * which would otherwise spread `node` and `children` onto the element.
 */
export const readNodeAttrs = (props: unknown): AttrBag => {
  if (!isRecord(props)) return {};
  if ("node" in props) {
    const node = props.node;
    return isRecord(node) && isRecord(node.attrs) ? node.attrs : {};
  }
  const { children: _children, ...attrs } = props;
  return attrs;
};

/** Whether a value is a node the renderer can dispatch on. */
export const isRenderNode = (value: unknown): value is RenderNode =>
  isRecord(value) && typeof value.type === "string";

/**
 * The alt text for an inline image, or `""` when none was authored.
 *
 * The editor's image node stores it as `alt` (TipTap's own attribute), and
 * markdown's `![alt](src)` arrives as `alt` too; `altText` is what a media
 * item calls it, and is accepted for nodes built from one. `title` is not used:
 * it is a tooltip, not a description, and announcing it as one would be wrong
 * as often as right.
 *
 * The fallback is an empty alt, which tells assistive technology the image is
 * decorative. The previous fallback — the literal word "image" — had screen
 * readers announce "image" for every picture in a body, which is the bug this
 * replaced.
 */
export const readAltText = (attrs: AttrBag): string =>
  readString(attrs.alt) ?? readString(attrs.altText) ?? "";

/**
 * The video id in a YouTube URL — watch, short-link, embed or shorts form — or
 * `undefined` when there is none to embed.
 */
export const readYoutubeId = (src: string): string | undefined =>
  /(?:[?&]v=|youtu\.be\/|\/embed\/|\/shorts\/)([\w-]+)/.exec(src)?.[1];
