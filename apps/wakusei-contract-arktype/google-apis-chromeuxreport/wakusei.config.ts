import { defineConfig } from 'wakusei'

export default defineConfig({
  // Chrome UX Report API v1, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/googleapis.com/chromeuxreport/v1/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/googleapis.com/chromeuxreport/v1/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
