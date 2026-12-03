import { defineConfig } from 'openapi-to-trpc'

export default defineConfig({
  // NetBox API 2.8, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/netboxdemo.com/2.8/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/netboxdemo.com/2.8/openapi.yaml',
  schema: 'valibot',
})
