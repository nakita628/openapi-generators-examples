import { defineConfig } from 'openapi-to-trpc'

// OnSched Consumer API v1, official OpenAPI spec:
// https://api.apis.guru/v2/specs/onsched.com/consumer/v1/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/onsched.com/consumer/v1/openapi.yaml', schema: 'valibot' })
