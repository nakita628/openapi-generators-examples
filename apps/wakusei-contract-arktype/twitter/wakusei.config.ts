import { defineConfig } from 'wakusei'

// X API v2 2.175, official OpenAPI spec:
// https://api.twitter.com/2/openapi.json
export default defineConfig({ input: 'https://api.twitter.com/2/openapi.json', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
