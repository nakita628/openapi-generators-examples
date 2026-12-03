import { defineConfig } from 'wakusei'

export default defineConfig({
  // Conjur 5.3.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/conjur.local/5.3.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/conjur.local/5.3.0/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
