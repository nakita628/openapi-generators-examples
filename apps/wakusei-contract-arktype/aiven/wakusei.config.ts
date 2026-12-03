import { defineConfig } from 'wakusei'

// Aiven API Documentation v1, official OpenAPI spec:
// https://api.aiven.io/doc/openapi.json
export default defineConfig({ input: 'https://api.aiven.io/doc/openapi.json', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
