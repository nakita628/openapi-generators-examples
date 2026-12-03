import { defineConfig } from 'wakusei'

// Amazon Elastic Container Registry Public 2020-10-30, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/ecr-public/2020-10-30/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/ecr-public/2020-10-30/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
