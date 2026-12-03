import { defineConfig } from 'wakusei'

export default defineConfig({
  // Open Policy Agent (OPA) REST API 0.28.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/openpolicy.local/0.28.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/openpolicy.local/0.28.0/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
