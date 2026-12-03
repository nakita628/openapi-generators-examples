import { defineConfig } from 'wakusei'

export default defineConfig({
  // Ecosystem API 0.0.6, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/apideck.com/ecosystem/0.0.6/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/apideck.com/ecosystem/0.0.6/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
