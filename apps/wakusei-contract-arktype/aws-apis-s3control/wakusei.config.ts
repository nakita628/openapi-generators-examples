import { defineConfig } from 'wakusei'

// AWS S3 Control 2018-08-20, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/s3control/2018-08-20/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/s3control/2018-08-20/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
