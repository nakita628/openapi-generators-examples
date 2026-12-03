import { defineConfig } from 'openapi-to-trpc'

export default defineConfig({
  // weather.gov API 3.12.2, official OpenAPI spec:
  // https://api.weather.gov/openapi.json
  input: 'https://api.weather.gov/openapi.json',
  schema: 'valibot',
})
