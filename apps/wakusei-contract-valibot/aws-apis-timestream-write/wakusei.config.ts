import { defineConfig } from 'wakusei'

export default defineConfig({
  // Amazon Timestream Write 2018-11-01, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/timestream-write/2018-11-01/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/timestream-write/2018-11-01/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
