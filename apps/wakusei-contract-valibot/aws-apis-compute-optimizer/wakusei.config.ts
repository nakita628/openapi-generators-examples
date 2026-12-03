import { defineConfig } from 'wakusei'

export default defineConfig({
  // AWS Compute Optimizer 2019-11-01, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/compute-optimizer/2019-11-01/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/compute-optimizer/2019-11-01/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
