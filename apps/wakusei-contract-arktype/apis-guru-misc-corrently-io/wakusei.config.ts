import { defineConfig } from 'wakusei'

export default defineConfig({
  // Corrently.io 2.0.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/corrently.io/2.0.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/corrently.io/2.0.0/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
