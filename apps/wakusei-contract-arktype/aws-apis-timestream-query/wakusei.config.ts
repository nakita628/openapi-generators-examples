import { defineConfig } from 'wakusei'

export default defineConfig({
  // Amazon Timestream Query 2018-11-01, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/timestream-query/2018-11-01/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/timestream-query/2018-11-01/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
