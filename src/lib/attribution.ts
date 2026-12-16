export const REFERRAL_OPTIONS = [
  "Google Search",
  "AI Assistant (ChatGPT, Claude, Perplexity)",
  "LinkedIn",
  "Upwork",
  "Referral / Word of Mouth",
  "Technical Blog / Guide",
  "Other",
] as const;

export interface AttributionData {
  referrer?: string;
  landingPage?: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
}

const STORAGE_KEY = "ng_first_touch_attribution";

export function captureFirstTouchAttribution(): void {
  if (typeof window === "undefined") return;
  try {
    if (sessionStorage.getItem(STORAGE_KEY)) return;

    const params = new URLSearchParams(window.location.search);
    const data: AttributionData = {
      referrer: document.referrer || "Direct / None",
      landingPage: window.location.pathname + (window.location.search || ""),
      utmSource: params.get("utm_source") || undefined,
      utmMedium: params.get("utm_medium") || undefined,
      utmCampaign: params.get("utm_campaign") || undefined,
    };

    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Ignore storage errors in restricted browsing modes
  }
}

export function getAttributionSummary(): AttributionData {
  if (typeof window === "undefined") return {};
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (raw) {
      return JSON.parse(raw) as AttributionData;
    }
    return {
      referrer: document.referrer || "Direct / None",
      landingPage: window.location.pathname,
    };
  } catch {
    return {};
  }
}

