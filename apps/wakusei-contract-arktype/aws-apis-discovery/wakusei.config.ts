import { defineConfig } from 'wakusei'

// AWS Application Discovery Service 2015-11-01, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/discovery/2015-11-01/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/discovery/2015-11-01/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
