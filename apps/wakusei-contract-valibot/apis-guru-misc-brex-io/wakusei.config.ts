import { defineConfig } from 'wakusei'

export default defineConfig({
  // KYC API Documentation 2021.12, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/brex.io/2021.12/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/brex.io/2021.12/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
