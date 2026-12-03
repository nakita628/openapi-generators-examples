import { defineConfig } from 'wakusei'

export default defineConfig({
  // NASCAR v2 1.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/sportsdata.io/nascar-v2/1.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/sportsdata.io/nascar-v2/1.0/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
