import { defineConfig } from 'wakusei'

export default defineConfig({
  // Hardware Sentry TrueSight Presentation Server REST API 11.1.00, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/truesight.local/11.1.00/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/truesight.local/11.1.00/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
