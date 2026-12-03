import { defineConfig } from 'wakusei'

export default defineConfig({
  // Einstein Vision and Einstein Language 2.0.1, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/salesforce.local/einstein/2.0.1/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/salesforce.local/einstein/2.0.1/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
