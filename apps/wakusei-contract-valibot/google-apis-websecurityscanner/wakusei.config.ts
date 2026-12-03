import { defineConfig } from 'wakusei'

export default defineConfig({
  // Web Security Scanner API v1beta, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/googleapis.com/websecurityscanner/v1beta/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/googleapis.com/websecurityscanner/v1beta/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
