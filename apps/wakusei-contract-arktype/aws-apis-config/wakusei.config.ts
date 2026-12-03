import { defineConfig } from 'wakusei'

// AWS Config 2014-11-12, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/config/2014-11-12/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/config/2014-11-12/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
