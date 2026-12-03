import { defineConfig } from 'openapi-to-trpc'

export default defineConfig({
  // OpenDota API 31.1.1, official OpenAPI spec:
  // https://api.opendota.com/api
  input: 'https://api.opendota.com/api',
  schema: 'valibot',
})
