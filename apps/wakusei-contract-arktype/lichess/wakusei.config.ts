import { defineConfig } from 'wakusei'

// Lichess.org API reference 2.0.183, official OpenAPI spec:
// https://lichess.org/api/openapi.yaml
export default defineConfig({ input: 'https://lichess.org/api/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
