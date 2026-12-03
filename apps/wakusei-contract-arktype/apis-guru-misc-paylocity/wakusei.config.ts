import { defineConfig } from 'wakusei'

export default defineConfig({
  // Paylocity API 2, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/paylocity.com/2/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/paylocity.com/2/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
