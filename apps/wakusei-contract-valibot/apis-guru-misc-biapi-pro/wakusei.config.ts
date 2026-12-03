import { defineConfig } from 'wakusei'

// Budgea API Documentation 2.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/biapi.pro/2.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/biapi.pro/2.0/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
