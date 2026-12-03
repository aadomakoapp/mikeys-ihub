// PostHog analytics (project 767595, US Cloud).
//
// Off unless VITE_POSTHOG_KEY is set when the site is built, so local dev,
// tests and forks send nothing. The key is PostHog's public project key
// (phc_…): it can only send events, and it ends up in the page either way.
//
// Records page views and visitors, plus one named event, `contact_clicked`,
// whenever someone taps a WhatsApp or phone link.
import { products, store } from "@/content";

export interface ContactClick {
  channel: "whatsapp" | "phone";
  /** A listed product the visitor tapped "buy" on. */
  product?: string;
  /** What they searched for when nothing in stock matched. */
  searched?: string;
}

/** Reads a tapped link's href. Returns null for anything that isn't WhatsApp or a phone number. */
export const contactClick = (href: string): ContactClick | null => {
  if (href.startsWith("tel:")) return { channel: "phone" };
  if (!href.startsWith("https://wa.me/")) return null;

  const text = new URL(href).searchParams.get("text") ?? "";
  if (!text.startsWith(store.whatsappOrderPrefix)) return { channel: "whatsapp" };

  const name = text.slice(store.whatsappOrderPrefix.length);
  return products.some((p) => p.name === name)
    ? { channel: "whatsapp", product: name }
    : { channel: "whatsapp", searched: name };
};

/** Which part of the page the link sits in: a section id, header or footer. */
const placement = (link: Element, channel: ContactClick["channel"]): string => {
  const area = link.closest("section[id], header, footer");
  if (area) return area.id || area.tagName.toLowerCase();
  // Only two contact links sit outside those: the floating WhatsApp button
  // and the phone numbers in the top bar.
  return channel === "whatsapp" ? "floating-button" : "top-bar";
};

export const initAnalytics = async (): Promise<void> => {
  const key = import.meta.env.VITE_POSTHOG_KEY;
  if (!key) return;

  // Loaded as its own chunk so it never delays the first paint.
  const { default: posthog } = await import("posthog-js");
  posthog.init(key, {
    api_host: "https://us.i.posthog.com",
    defaults: "2026-08-30", // includes page views on client-side route changes
  });

  document.addEventListener(
    "click",
    (e) => {
      const link = (e.target as Element | null)?.closest?.("a[href]");
      const click = link && contactClick(link.getAttribute("href") ?? "");
      if (!click) return;
      posthog.capture("contact_clicked", { ...click, placement: placement(link, click.channel) });
    },
    { capture: true },
  );
};
