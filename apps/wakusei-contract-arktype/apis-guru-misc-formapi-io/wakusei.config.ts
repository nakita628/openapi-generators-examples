import { defineConfig } from 'wakusei'

export default defineConfig({
  // API v1 v1, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/formapi.io/v1/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/formapi.io/v1/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
