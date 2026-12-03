import { defineConfig } from 'wakusei'

export default defineConfig({
  // Budgea API Documentation 2.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/biapi.pro/2.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/biapi.pro/2.0/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
