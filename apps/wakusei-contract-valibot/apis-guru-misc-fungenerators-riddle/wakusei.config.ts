import { defineConfig } from 'wakusei'

// Fun Generators API 1.5, official OpenAPI spec:
// https://api.apis.guru/v2/specs/fungenerators.com/riddle/1.5/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/fungenerators.com/riddle/1.5/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
