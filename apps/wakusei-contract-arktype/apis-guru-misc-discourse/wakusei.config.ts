import { defineConfig } from 'wakusei'

export default defineConfig({
  // Discourse API Documentation latest, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/discourse.local/latest/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/discourse.local/latest/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
