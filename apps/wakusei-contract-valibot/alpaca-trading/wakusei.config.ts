import { defineConfig } from 'wakusei'

// Trading API 2.0.1, official OpenAPI spec:
// https://docs.alpaca.markets/openapi/trading-api.json
export default defineConfig({ input: 'https://docs.alpaca.markets/openapi/trading-api.json', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
