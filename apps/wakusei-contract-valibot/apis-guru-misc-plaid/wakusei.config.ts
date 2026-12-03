import { defineConfig } from 'wakusei'

export default defineConfig({
  // The Plaid API 2020-09-14_1.334.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/plaid.com/2020-09-14_1.334.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/plaid.com/2020-09-14_1.334.0/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
