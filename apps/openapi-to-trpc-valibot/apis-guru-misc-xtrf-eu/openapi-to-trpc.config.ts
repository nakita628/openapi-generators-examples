import { defineConfig } from 'openapi-to-trpc'

export default defineConfig({
  // XTRF Home Portal API 2.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/xtrf.eu/2.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/xtrf.eu/2.0/openapi.yaml',
  schema: 'valibot',
})
