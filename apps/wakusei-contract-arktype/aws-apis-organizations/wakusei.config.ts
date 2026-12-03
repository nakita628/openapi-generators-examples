import { defineConfig } from 'wakusei'

// AWS Organizations 2016-11-28, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/organizations/2016-11-28/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/organizations/2016-11-28/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
