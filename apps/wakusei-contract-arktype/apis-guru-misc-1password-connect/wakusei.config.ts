import { defineConfig } from 'wakusei'

export default defineConfig({
  // 1Password Connect 1.5.7, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/1password.local/connect/1.5.7/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/1password.local/connect/1.5.7/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
