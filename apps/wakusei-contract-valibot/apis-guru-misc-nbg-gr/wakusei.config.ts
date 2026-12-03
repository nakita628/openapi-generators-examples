import { defineConfig } from 'wakusei'

export default defineConfig({
  // Account and Transaction API Specification - UK v3.1.5, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/nbg.gr/v3.1.5/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/nbg.gr/v3.1.5/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
