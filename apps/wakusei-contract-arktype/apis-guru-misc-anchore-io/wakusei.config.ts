import { defineConfig } from 'wakusei'

export default defineConfig({
  // Anchore Engine API Server 0.1.20, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/anchore.io/0.1.20/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/anchore.io/0.1.20/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
