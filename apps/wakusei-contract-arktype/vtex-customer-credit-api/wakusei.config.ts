import { defineConfig } from 'wakusei'

export default defineConfig({
  // Customer Credit API 1.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/vtex.local/Customer-Credit-API/1.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/vtex.local/Customer-Credit-API/1.0/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
