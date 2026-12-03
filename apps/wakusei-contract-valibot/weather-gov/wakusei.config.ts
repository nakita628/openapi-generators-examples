import { defineConfig } from 'wakusei'

// weather.gov API 3.12.2, official OpenAPI spec:
// https://api.weather.gov/openapi.json
export default defineConfig({ input: 'https://api.weather.gov/openapi.json', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
