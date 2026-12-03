import { defineConfig } from 'wakusei'

export default defineConfig({
  // brainbi 1.0.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/brainbi.net/1.0.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/brainbi.net/1.0.0/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
