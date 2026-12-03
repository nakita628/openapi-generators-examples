import { defineConfig } from 'wakusei'

export default defineConfig({
  // Service Quotas 2019-06-24, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/service-quotas/2019-06-24/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/service-quotas/2019-06-24/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
