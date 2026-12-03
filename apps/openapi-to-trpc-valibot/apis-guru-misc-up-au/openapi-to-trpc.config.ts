import { defineConfig } from 'openapi-to-trpc'

// Up API v1, official OpenAPI spec:
// https://api.apis.guru/v2/specs/up.com.au/v1/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/up.com.au/v1/openapi.yaml', schema: 'valibot' })
