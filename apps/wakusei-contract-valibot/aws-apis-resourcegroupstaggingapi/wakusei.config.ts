import { defineConfig } from 'wakusei'

export default defineConfig({
  // AWS Resource Groups Tagging API 2017-01-26, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/resourcegroupstaggingapi/2017-01-26/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/resourcegroupstaggingapi/2017-01-26/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
