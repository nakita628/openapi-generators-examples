import { defineConfig } from 'wakusei'

export default defineConfig({
  // BikeWise API v2 v2, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/bikewise.org/v2/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/bikewise.org/v2/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
