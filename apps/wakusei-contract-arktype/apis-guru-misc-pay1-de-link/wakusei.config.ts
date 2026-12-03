import { defineConfig } from 'wakusei'

export default defineConfig({
  // PAYONE Link API v1, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/pay1.de/link/v1/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/pay1.de/link/v1/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
