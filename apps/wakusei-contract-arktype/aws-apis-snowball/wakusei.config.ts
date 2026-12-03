import { defineConfig } from 'wakusei'

// Amazon Import/Export Snowball 2016-06-30, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/snowball/2016-06-30/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/snowball/2016-06-30/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
