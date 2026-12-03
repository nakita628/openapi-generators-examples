import { defineConfig } from 'openapi-to-trpc'

// Box Platform API 2.0.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/box.com/2.0.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/box.com/2.0.0/openapi.yaml', schema: 'valibot' })
