import { defineConfig } from 'wakusei'

export default defineConfig({
  // AWS Marketplace Catalog Service 2018-09-17, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/marketplace-catalog/2018-09-17/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/marketplace-catalog/2018-09-17/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
