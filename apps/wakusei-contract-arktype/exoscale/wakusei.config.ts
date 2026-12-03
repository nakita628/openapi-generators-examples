import { defineConfig } from 'wakusei'

export default defineConfig({
  // Exoscale API 2.0.0, official OpenAPI spec:
  // https://openapi-v2.exoscale.com/source.json
  input: 'https://openapi-v2.exoscale.com/source.json',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
