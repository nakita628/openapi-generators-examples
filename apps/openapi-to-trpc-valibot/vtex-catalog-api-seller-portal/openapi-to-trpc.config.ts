import { defineConfig } from 'openapi-to-trpc'

// Catalog API - Seller Portal 1.0.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/vtex.local/Catalog-API-Seller-Portal/1.0.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/vtex.local/Catalog-API-Seller-Portal/1.0.0/openapi.yaml', schema: 'valibot' })
