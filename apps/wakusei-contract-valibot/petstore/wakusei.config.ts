import { defineConfig } from 'wakusei'

// Swagger Petstore - OpenAPI 3.0 1.0.27, official OpenAPI spec:
// https://petstore3.swagger.io/api/v3/openapi.json
export default defineConfig({ input: 'https://petstore3.swagger.io/api/v3/openapi.json', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
