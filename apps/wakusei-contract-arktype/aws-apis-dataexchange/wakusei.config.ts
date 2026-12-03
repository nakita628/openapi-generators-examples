import { defineConfig } from 'wakusei'

export default defineConfig({
  // AWS Data Exchange 2017-07-25, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/dataexchange/2017-07-25/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/dataexchange/2017-07-25/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
