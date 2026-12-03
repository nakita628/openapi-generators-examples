import { defineConfig } from 'wakusei'

// AWS Health APIs and Notifications 2016-08-04, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/health/2016-08-04/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/health/2016-08-04/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
