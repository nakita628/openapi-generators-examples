import { defineConfig } from 'openapi-to-trpc'

// Sync for Commerce API 1.1, official OpenAPI spec:
// https://api.apis.guru/v2/specs/codat.io/sync-for-commerce/1.1/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/codat.io/sync-for-commerce/1.1/openapi.yaml', schema: 'valibot' })
