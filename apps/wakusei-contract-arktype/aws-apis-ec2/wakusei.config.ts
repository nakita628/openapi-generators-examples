import { defineConfig } from 'wakusei'

// Amazon Elastic Compute Cloud 2016-11-15, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/ec2/2016-11-15/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/ec2/2016-11-15/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
