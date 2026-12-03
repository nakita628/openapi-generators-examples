import { defineConfig } from 'wakusei'

export default defineConfig({
  // Snyk API 1.0.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/snyk.io/1.0.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/snyk.io/1.0.0/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
