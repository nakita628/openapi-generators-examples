import { defineConfig } from 'wakusei'

// Serverless VPC Access API v1, official OpenAPI spec:
// https://api.apis.guru/v2/specs/googleapis.com/vpcaccess/v1/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/googleapis.com/vpcaccess/v1/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
