import { defineConfig } from 'wakusei'

export default defineConfig({
  // AWS Marketplace Entitlement Service 2017-01-11, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/entitlement.marketplace/2017-01-11/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/entitlement.marketplace/2017-01-11/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
