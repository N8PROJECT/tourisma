import type { Language } from "./data";

export const exchangeRateRefreshMs = 60_000;

export type ExchangeRate = {
  idrPerUsd: number;
  checkedAt: string;
} & ({source: "biquote"; quotedAt: string} | {source: "frankfurter"; rateDate: string});

const usdFormat = {
  en: new Intl.NumberFormat("en-US", {style: "currency", currency: "USD", currencyDisplay: "code"}),
  id: new Intl.NumberFormat("id-ID", {style: "currency", currency: "USD", currencyDisplay: "code"}),
};

export function formatUsd(idr: number, idrPerUsd: number, language: Language) {
  return usdFormat[language].format(idr / idrPerUsd);
}
