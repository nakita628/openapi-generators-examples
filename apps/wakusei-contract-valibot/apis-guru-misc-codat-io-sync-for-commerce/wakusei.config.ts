import { defineConfig } from 'wakusei'

// Sync for Commerce API 1.1, official OpenAPI spec:
// https://api.apis.guru/v2/specs/codat.io/sync-for-commerce/1.1/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/codat.io/sync-for-commerce/1.1/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
