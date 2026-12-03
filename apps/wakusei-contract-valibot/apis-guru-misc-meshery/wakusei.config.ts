import { defineConfig } from 'wakusei'

export default defineConfig({
  // Meshery API. 0.4.27, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/meshery.local/0.4.27/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/meshery.local/0.4.27/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
