import { defineConfig } from 'openapi-to-trpc'

export default defineConfig({
  // Safe Browsing API v4, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/googleapis.com/safebrowsing/v4/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/googleapis.com/safebrowsing/v4/openapi.yaml',
  schema: 'valibot',
})
