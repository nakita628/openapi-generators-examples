import { defineConfig } from 'wakusei'

// BikeWise API v2 v2, official OpenAPI spec:
// https://api.apis.guru/v2/specs/bikewise.org/v2/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/bikewise.org/v2/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
