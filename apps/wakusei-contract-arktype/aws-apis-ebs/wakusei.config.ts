import { defineConfig } from 'wakusei'

export default defineConfig({
  // Amazon Elastic Block Store 2019-11-02, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/ebs/2019-11-02/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/ebs/2019-11-02/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
