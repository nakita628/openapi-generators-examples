import { defineConfig } from 'wakusei'

// BC Route Planner REST API 2.0.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/gov.bc.ca/router/2.0.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/gov.bc.ca/router/2.0.0/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
