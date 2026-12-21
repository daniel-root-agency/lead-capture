// Ready-made "the visitor clicked an ad" addresses. Each is a query string
// added to a page's address, exactly as an ad platform would add it.

export const PRESETS = [
  {
    label: "Google Ads (all five tags + click id)",
    query: "utm_source=google&utm_medium=cpc&utm_campaign=spring-roof&utm_term=roof+repair&utm_content=ad-a&gclid=TEST-GCLID-001",
  },
  { label: "Facebook Ads", query: "utm_source=facebook&utm_medium=paid_social&utm_campaign=fb-promo&fbclid=TEST-FBCLID-001" },
  { label: "Microsoft (Bing) Ads", query: "utm_source=bing&utm_medium=cpc&utm_campaign=bing-search&msclkid=TEST-MSCLKID-001" },
  { label: "Email newsletter", query: "utm_source=newsletter&utm_medium=email&utm_campaign=december-news" },
  { label: "Organic social post", query: "utm_source=instagram&utm_medium=social&utm_campaign=before-after-post" },
  { label: "Source only", query: "utm_source=google" },
  { label: "Campaign only", query: "utm_campaign=only-campaign" },
  { label: "Click id only (no UTM tags)", query: "gclid=TEST-GCLID-ONLY" },
  { label: "Capitals: Facebook / CPC", query: "utm_source=Facebook&utm_medium=CPC&utm_campaign=Caps-Test" },
  { label: "Space in the source: face book", query: "utm_source=face%20book&utm_medium=cpc&utm_campaign=space-test" },
  { label: "Unknown source: billboard", query: "utm_source=billboard-i35&utm_medium=offline&utm_campaign=highway" },
  { label: "No tags (direct visit)", query: "" },
];
