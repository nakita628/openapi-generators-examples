import { defineConfig } from 'openapi-to-trpc'

// Cloud Storage JSON API v1, official OpenAPI spec:
// https://api.apis.guru/v2/specs/googleapis.com/storage/v1/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/googleapis.com/storage/v1/openapi.yaml', schema: 'valibot' })
