import { defineConfig } from 'wakusei'

export default defineConfig({
  // AWS Proton 2020-07-20, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/proton/2020-07-20/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/proton/2020-07-20/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
