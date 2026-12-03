import { defineConfig } from 'wakusei'

export default defineConfig({
  // Cloud Document AI API v1beta3, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/googleapis.com/documentai/v1beta3/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/googleapis.com/documentai/v1beta3/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
