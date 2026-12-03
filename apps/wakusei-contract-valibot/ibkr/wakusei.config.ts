import { defineConfig } from 'wakusei'

export default defineConfig({
  // IB REST API 2.42.0, official OpenAPI spec:
  // https://api.ibkr.com/gw/api/v3/api-docs
  input: 'https://api.ibkr.com/gw/api/v3/api-docs',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
