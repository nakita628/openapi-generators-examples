import { defineConfig } from 'wakusei'

export default defineConfig({
  // AWS Cost Explorer Service 2017-10-25, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/ce/2017-10-25/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/ce/2017-10-25/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
