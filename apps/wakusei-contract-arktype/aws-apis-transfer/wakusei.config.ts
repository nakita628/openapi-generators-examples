import { defineConfig } from 'wakusei'

export default defineConfig({
  // AWS Transfer Family 2018-11-05, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/transfer/2018-11-05/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/transfer/2018-11-05/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
