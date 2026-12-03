import { defineConfig } from 'wakusei'

// Psycholinguistic Text Analytics 1.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/symanto.net/1.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/symanto.net/1.0/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
