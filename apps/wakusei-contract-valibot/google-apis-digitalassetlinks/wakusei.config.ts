import { defineConfig } from 'wakusei'

export default defineConfig({
  // Digital Asset Links API v1, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/googleapis.com/digitalassetlinks/v1/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/googleapis.com/digitalassetlinks/v1/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
