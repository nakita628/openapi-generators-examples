import { defineConfig } from 'openapi-to-trpc'

// Aiven API Documentation v1, official OpenAPI spec:
// https://api.aiven.io/doc/openapi.json
export default defineConfig({ input: 'https://api.aiven.io/doc/openapi.json', schema: 'valibot' })
