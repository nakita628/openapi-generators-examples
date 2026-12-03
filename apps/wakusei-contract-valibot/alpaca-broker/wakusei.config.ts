import { defineConfig } from 'wakusei'

export default defineConfig({
  // Broker API 1.1.1, official OpenAPI spec:
  // https://docs.alpaca.markets/openapi/broker-api.json
  input: 'https://docs.alpaca.markets/openapi/broker-api.json',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
