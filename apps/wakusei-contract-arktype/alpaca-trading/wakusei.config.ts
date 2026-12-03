import { defineConfig } from 'wakusei'

export default defineConfig({
  // Trading API 2.0.1, official OpenAPI spec:
  // https://docs.alpaca.markets/openapi/trading-api.json
  input: 'https://docs.alpaca.markets/openapi/trading-api.json',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
