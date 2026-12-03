import { defineConfig } from 'wakusei'

export default defineConfig({
  // AWS Resource Groups 2017-11-27, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/resource-groups/2017-11-27/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/resource-groups/2017-11-27/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
