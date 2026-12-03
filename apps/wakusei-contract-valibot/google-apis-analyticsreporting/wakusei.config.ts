import { defineConfig } from 'wakusei'

export default defineConfig({
  // Analytics Reporting API v4, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/googleapis.com/analyticsreporting/v4/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/googleapis.com/analyticsreporting/v4/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
