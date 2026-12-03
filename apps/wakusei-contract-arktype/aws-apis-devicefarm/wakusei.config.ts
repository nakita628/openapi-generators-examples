import { defineConfig } from 'wakusei'

export default defineConfig({
  // AWS Device Farm 2015-06-23, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/devicefarm/2015-06-23/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/devicefarm/2015-06-23/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
