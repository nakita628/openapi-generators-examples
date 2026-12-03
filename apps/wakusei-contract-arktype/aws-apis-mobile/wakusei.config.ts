import { defineConfig } from 'wakusei'

// AWS Mobile 2017-07-01, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/mobile/2017-07-01/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/mobile/2017-07-01/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
