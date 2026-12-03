import { defineConfig } from 'wakusei'

// MLB v3 Projections 1.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/sportsdata.io/mlb-v3-projections/1.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/sportsdata.io/mlb-v3-projections/1.0/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
