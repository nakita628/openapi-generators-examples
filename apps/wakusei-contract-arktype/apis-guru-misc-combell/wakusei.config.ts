import { defineConfig } from 'wakusei'

export default defineConfig({
  // Public Api v2, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/combell.com/v2/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/combell.com/v2/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
