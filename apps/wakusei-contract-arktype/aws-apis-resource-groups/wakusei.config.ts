import { defineConfig } from 'wakusei'

// AWS Resource Groups 2017-11-27, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/resource-groups/2017-11-27/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/resource-groups/2017-11-27/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
