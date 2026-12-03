import { defineConfig } from 'wakusei'

// Swagger API2Cart 1.1, official OpenAPI spec:
// https://api.apis.guru/v2/specs/api2cart.com/1.1/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/api2cart.com/1.1/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
