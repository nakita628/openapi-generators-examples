import { defineConfig } from 'openapi-to-trpc'

export default defineConfig({
  // Search Services 1.0.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/archive.org/search/1.0.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/archive.org/search/1.0.0/openapi.yaml',
  schema: 'valibot',
})
