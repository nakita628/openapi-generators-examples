import { defineConfig } from 'openapi-to-trpc'

// Travel Partner API v3, official OpenAPI spec:
// https://api.apis.guru/v2/specs/google.com/v3/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/google.com/v3/openapi.yaml', schema: 'valibot' })
