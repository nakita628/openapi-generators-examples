import { defineConfig } from 'wakusei'

export default defineConfig({
  // Market Data API 1.1, official OpenAPI spec:
  // https://docs.alpaca.markets/openapi/market-data-api.json
  input: 'https://docs.alpaca.markets/openapi/market-data-api.json',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
