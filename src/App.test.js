import { CoinList, SingleCoin, HistoricalChart, TrendingCoins } from "./config/api";

describe("CoinGecko API URL builders", () => {
  test("CoinList builds market endpoint for currency", () => {
    expect(CoinList("INR")).toBe(
      "https://api.coingecko.com/api/v3/coins/markets?vs_currency=INR&order=market_cap_desc&per_page=100&page=1&sparkline=false"
    );
  });

  test("SingleCoin builds coin detail endpoint", () => {
    expect(SingleCoin("bitcoin")).toBe(
      "https://api.coingecko.com/api/v3/coins/bitcoin"
    );
  });

  test("HistoricalChart builds market_chart endpoint with default days", () => {
    expect(HistoricalChart("ethereum", undefined, "USD")).toBe(
      "https://api.coingecko.com/api/v3/coins/ethereum/market_chart?vs_currency=USD&days=365"
    );
  });

  test("TrendingCoins builds trending endpoint for currency", () => {
    expect(TrendingCoins("EUR")).toBe(
      "https://api.coingecko.com/api/v3/coins/markets?vs_currency=EUR&order=gecko_desc&per_page=10&page=1&sparkline=false&price_change_percentage=24h"
    );
  });
});
