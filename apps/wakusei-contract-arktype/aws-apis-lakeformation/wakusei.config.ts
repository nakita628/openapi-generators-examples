import { defineConfig } from 'wakusei'

// AWS Lake Formation 2017-03-31, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/lakeformation/2017-03-31/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/lakeformation/2017-03-31/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
