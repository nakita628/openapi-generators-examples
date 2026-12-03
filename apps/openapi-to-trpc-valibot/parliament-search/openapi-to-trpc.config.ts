import { defineConfig } from 'openapi-to-trpc'

export default defineConfig({
  // UK Parliament Search Service Live, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/parliament.uk/search/Live/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/parliament.uk/search/Live/openapi.yaml',
  schema: 'valibot',
})
