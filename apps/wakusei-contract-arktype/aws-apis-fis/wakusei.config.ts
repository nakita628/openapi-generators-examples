import { defineConfig } from 'wakusei'

export default defineConfig({
  // AWS Fault Injection Simulator 2020-12-01, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/fis/2020-12-01/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/fis/2020-12-01/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
