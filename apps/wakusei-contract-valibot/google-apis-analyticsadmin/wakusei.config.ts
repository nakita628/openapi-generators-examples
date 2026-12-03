import { defineConfig } from 'wakusei'

export default defineConfig({
  // Google Analytics Admin API v1beta, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/googleapis.com/analyticsadmin/v1beta/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/googleapis.com/analyticsadmin/v1beta/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
