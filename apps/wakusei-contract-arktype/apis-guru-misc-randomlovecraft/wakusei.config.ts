import { defineConfig } from 'wakusei'

export default defineConfig({
  // Random Lovecraft 1.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/randomlovecraft.com/1.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/randomlovecraft.com/1.0/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
