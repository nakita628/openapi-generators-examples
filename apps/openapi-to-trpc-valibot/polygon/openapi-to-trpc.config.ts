import { defineConfig } from 'openapi-to-trpc'

// Massive API 1.0.0, official OpenAPI spec:
// https://api.polygon.io/openapi
export default defineConfig({ input: 'https://api.polygon.io/openapi', schema: 'valibot' })
