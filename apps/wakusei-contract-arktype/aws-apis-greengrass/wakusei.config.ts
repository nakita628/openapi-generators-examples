import { defineConfig } from 'wakusei'

// AWS Greengrass 2017-06-07, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/greengrass/2017-06-07/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/greengrass/2017-06-07/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
