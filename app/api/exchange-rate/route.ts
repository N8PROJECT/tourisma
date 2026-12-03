import { exchangeRateRefreshMs, type ExchangeRate } from "../../exchange-rate";

let cached: {rate: ExchangeRate; expiresAt: number} | undefined;
let pending: Promise<ExchangeRate> | undefined;

async function loadRate(): Promise<ExchangeRate> {
  try {
    const response = await fetch("https://biquote.io/api/USDIDR", {
      cache: "no-store",
      signal: AbortSignal.timeout(3000),
    });
    if (response.ok) {
      const {symbol, mid, timestamp, stale} = await response.json();
      if (symbol === "USDIDR" && Number.isFinite(mid) && mid > 0
        && typeof timestamp === "string" && Number.isFinite(Date.parse(timestamp)) && stale === false) {
        return {source: "biquote", idrPerUsd: mid, quotedAt: timestamp, checkedAt: new Date().toISOString()};
      }
    }
  } catch {
    // Use the labeled reference rate if the primary feed is unavailable.
  }

  const response = await fetch("https://api.frankfurter.dev/v2/rate/usd/idr", {
    next: {revalidate: 300},
    signal: AbortSignal.timeout(4000),
  });
  if (!response.ok) throw new Error("Reference rate unavailable");
  const {base, quote, rate, date} = await response.json();
  if (base !== "USD" || quote !== "IDR" || !Number.isFinite(rate) || rate <= 0
    || typeof date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    throw new Error("Invalid reference rate");
  }
  return {source: "frankfurter", idrPerUsd: rate, rateDate: date, checkedAt: new Date().toISOString()};
}

export async function GET() {
  const headers = {"Cache-Control": "no-store"};
  try {
    if (cached && cached.expiresAt > Date.now()) return Response.json(cached.rate, {headers});

    pending ??= loadRate().then(rate => {
      cached = {rate, expiresAt: Date.now() + exchangeRateRefreshMs - 5000};
      return rate;
    }).finally(() => { pending = undefined; });

    return Response.json(await pending, {headers});
  } catch {
    return Response.json({error: "exchange_rate_unavailable"}, {status: 503, headers});
  }
}
