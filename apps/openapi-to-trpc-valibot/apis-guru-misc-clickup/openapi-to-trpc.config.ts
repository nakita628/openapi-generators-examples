import { defineConfig } from 'openapi-to-trpc'

// clickup20 1.0.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/clickup.com/1.0.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/clickup.com/1.0.0/openapi.yaml', schema: 'valibot' })
