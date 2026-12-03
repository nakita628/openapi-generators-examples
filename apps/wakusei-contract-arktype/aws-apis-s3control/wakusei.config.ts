import { defineConfig } from 'wakusei'

export default defineConfig({
  // AWS S3 Control 2018-08-20, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/s3control/2018-08-20/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/s3control/2018-08-20/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
