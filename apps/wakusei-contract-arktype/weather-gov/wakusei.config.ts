import { defineConfig } from 'wakusei'

export default defineConfig({
  // weather.gov API 3.12.2, official OpenAPI spec:
  // https://api.weather.gov/openapi.json
  input: 'https://api.weather.gov/openapi.json',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
