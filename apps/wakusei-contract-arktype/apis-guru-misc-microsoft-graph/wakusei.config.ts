import { defineConfig } from 'wakusei'

export default defineConfig({
  // OData Service for namespace microsoft.graph 1.0.1, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/microsoft.com/graph/1.0.1/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/microsoft.com/graph/1.0.1/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
