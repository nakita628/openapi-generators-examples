import { defineConfig } from 'wakusei'

// Service Quotas 2019-06-24, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/service-quotas/2019-06-24/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/service-quotas/2019-06-24/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
