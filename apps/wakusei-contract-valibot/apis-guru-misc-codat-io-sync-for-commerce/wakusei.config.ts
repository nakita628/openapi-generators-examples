import { defineConfig } from 'wakusei'

export default defineConfig({
  // Sync for Commerce API 1.1, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/codat.io/sync-for-commerce/1.1/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/codat.io/sync-for-commerce/1.1/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
