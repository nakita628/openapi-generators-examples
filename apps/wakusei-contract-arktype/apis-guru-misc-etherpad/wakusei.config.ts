import { defineConfig } from 'wakusei'

export default defineConfig({
  // Etherpad API 1.2.15, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/etherpad.local/1.2.15/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/etherpad.local/1.2.15/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
