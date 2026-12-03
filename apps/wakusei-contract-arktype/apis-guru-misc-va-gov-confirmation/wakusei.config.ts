import { defineConfig } from 'wakusei'

export default defineConfig({
  // Veteran Confirmation 0.0.1, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/va.gov/confirmation/0.0.1/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/va.gov/confirmation/0.0.1/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
