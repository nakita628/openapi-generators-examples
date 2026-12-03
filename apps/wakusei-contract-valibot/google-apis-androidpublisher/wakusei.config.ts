import { defineConfig } from 'wakusei'

export default defineConfig({
  // Google Play Android Developer API v3, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/googleapis.com/androidpublisher/v3/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/googleapis.com/androidpublisher/v3/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
