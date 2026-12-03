import { defineConfig } from 'wakusei'

export default defineConfig({
  // Marketcheck APIs 2.01, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/apigee.net/marketcheck-cars/2.01/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/apigee.net/marketcheck-cars/2.01/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
