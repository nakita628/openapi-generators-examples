import { defineConfig } from 'wakusei'

// Replicate HTTP API 1.0.0-a1, official OpenAPI spec:
// https://api.replicate.com/openapi.json
export default defineConfig({ input: 'https://api.replicate.com/openapi.json', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
