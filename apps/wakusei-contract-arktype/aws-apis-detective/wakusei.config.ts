import { defineConfig } from 'wakusei'

// Amazon Detective 2018-10-26, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/detective/2018-10-26/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/detective/2018-10-26/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
