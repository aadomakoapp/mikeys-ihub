import { describe, it, expect } from "vitest";
import { contactClick } from "@/lib/analytics";
import { products, store, telLink, whatsappLink } from "@/content";

describe("contactClick", () => {
  it("names the product on a buy-on-WhatsApp link", () => {
    const name = products[0].name;
    expect(contactClick(whatsappLink(`${store.whatsappOrderPrefix}${name}`))).toEqual({
      channel: "whatsapp",
      product: name,
    });
  });

  it("keeps an unlisted search separate from listed products", () => {
    expect(contactClick(whatsappLink(`${store.whatsappOrderPrefix}playstation`))).toEqual({
      channel: "whatsapp",
      searched: "playstation",
    });
  });

  it("handles plain WhatsApp and phone links, ignores the rest", () => {
    expect(contactClick(whatsappLink())).toEqual({ channel: "whatsapp" });
    expect(contactClick(whatsappLink(store.whatsappQuestion))).toEqual({ channel: "whatsapp" });
    expect(contactClick(telLink(store.phones[0]))).toEqual({ channel: "phone" });
    expect(contactClick("#featured")).toBeNull();
    expect(contactClick(store.instagram)).toBeNull();
  });
});
