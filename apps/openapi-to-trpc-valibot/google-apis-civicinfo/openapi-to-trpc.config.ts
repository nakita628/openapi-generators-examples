import { defineConfig } from 'openapi-to-trpc'

// Google Civic Information API v2, official OpenAPI spec:
// https://api.apis.guru/v2/specs/googleapis.com/civicinfo/v2/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/googleapis.com/civicinfo/v2/openapi.yaml', schema: 'valibot' })
