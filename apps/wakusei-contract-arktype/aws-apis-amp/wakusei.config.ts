import { defineConfig } from 'wakusei'

export default defineConfig({
  // Amazon Prometheus Service 2020-08-01, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/amp/2020-08-01/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/amp/2020-08-01/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
