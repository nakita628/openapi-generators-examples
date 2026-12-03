import { defineConfig } from 'openapi-to-trpc'

// X API v2 2.175, official OpenAPI spec:
// https://api.twitter.com/2/openapi.json
export default defineConfig({ input: 'https://api.twitter.com/2/openapi.json', schema: 'valibot' })
