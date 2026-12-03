import { defineConfig } from 'wakusei'

export default defineConfig({
  // Facts API 1.5, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/fungenerators.com/random-facts/1.5/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/fungenerators.com/random-facts/1.5/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
