import { defineConfig } from 'wakusei'

export default defineConfig({
  // Shorten.REST API Documentation 1.0.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/shorten.rest/1.0.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/shorten.rest/1.0.0/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
