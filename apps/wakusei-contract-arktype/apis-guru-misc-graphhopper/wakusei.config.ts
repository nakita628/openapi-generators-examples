import { defineConfig } from 'wakusei'

// GraphHopper Directions API 1.0.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/graphhopper.com/1.0.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/graphhopper.com/1.0.0/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
