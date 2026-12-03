import { defineConfig } from 'wakusei'

// AWS Transfer Family 2018-11-05, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/transfer/2018-11-05/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/transfer/2018-11-05/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
