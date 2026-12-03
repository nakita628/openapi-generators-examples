import { defineConfig } from 'wakusei'

export default defineConfig({
  // Open States API v3 2021.11.12, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/openstates.org/2021.11.12/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/openstates.org/2021.11.12/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
