import { defineConfig } from 'wakusei'

// Wordnik 4.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/wordnik.com/4.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/wordnik.com/4.0/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
