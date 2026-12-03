import { defineConfig } from 'wakusei'

export default defineConfig({
  // AWSServerlessApplicationRepository 2017-09-08, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/serverlessrepo/2017-09-08/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/serverlessrepo/2017-09-08/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
