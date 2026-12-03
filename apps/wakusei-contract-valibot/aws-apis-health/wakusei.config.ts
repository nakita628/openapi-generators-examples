import { defineConfig } from 'wakusei'

export default defineConfig({
  // AWS Health APIs and Notifications 2016-08-04, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/health/2016-08-04/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/health/2016-08-04/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
