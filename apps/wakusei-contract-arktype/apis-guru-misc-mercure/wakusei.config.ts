import { defineConfig } from 'wakusei'

export default defineConfig({
  // The Mercure protocol 0.3.2, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/mercure.local/0.3.2/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/mercure.local/0.3.2/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
