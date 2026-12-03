import { defineConfig } from 'wakusei'

// Facts API 1.5, official OpenAPI spec:
// https://api.apis.guru/v2/specs/fungenerators.com/random-facts/1.5/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/fungenerators.com/random-facts/1.5/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
