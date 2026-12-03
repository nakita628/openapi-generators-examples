import { defineConfig } from 'wakusei'

export default defineConfig({
  // Cloud Tool Results API v1beta3, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/googleapis.com/toolresults/v1beta3/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/googleapis.com/toolresults/v1beta3/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
