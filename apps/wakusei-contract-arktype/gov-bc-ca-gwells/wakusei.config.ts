import { defineConfig } from 'wakusei'

// Groundwater Wells, Aquifers and Registry API v1, official OpenAPI spec:
// https://api.apis.guru/v2/specs/gov.bc.ca/gwells/v1/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/gov.bc.ca/gwells/v1/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
