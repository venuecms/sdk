// Stored node attrs can be missing, null or the wrong type. These reads never
// throw, because a throw during server render drops the page's server HTML.
import type { RenderNode } from "./types";

type AttrBag = { readonly [attr: string]: unknown };

const isRecord = (value: unknown): value is AttrBag =>
  typeof value === "object" && value !== null && !Array.isArray(value);

export const readString = (value: unknown): string | undefined =>
  typeof value === "string" && value.trim() !== "" ? value : undefined;

export const readPositiveNumber = (value: unknown): number | undefined => {
  const n = typeof value === "string" ? Number(value) : value;
  return typeof n === "number" && Number.isFinite(n) && n > 0 ? n : undefined;
};

// JSON nodes arrive as `{ node: { attrs } }`; the markdown renderer passes the
// element's HTML attributes as the props themselves.
export const readNodeAttrs = (props: unknown): AttrBag => {
  if (!isRecord(props)) return {};
  if ("node" in props) {
    const node = props.node;
    return isRecord(node) && isRecord(node.attrs) ? node.attrs : {};
  }
  const { children: _children, ...attrs } = props;
  return attrs;
};

export const isRenderNode = (value: unknown): value is RenderNode =>
  isRecord(value) && typeof value.type === "string";

// No authored alt falls back to `""` (decorative), not a placeholder word that
// screen readers would announce.
export const readAltText = (attrs: AttrBag): string =>
  readString(attrs.alt) ?? readString(attrs.altText) ?? "";

export const readYoutubeId = (src: string): string | undefined =>
  /(?:[?&]v=|youtu\.be\/|\/embed\/|\/shorts\/)([\w-]+)/.exec(src)?.[1];
