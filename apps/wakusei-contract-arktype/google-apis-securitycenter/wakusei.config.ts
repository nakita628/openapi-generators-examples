import { defineConfig } from 'wakusei'

export default defineConfig({
  // Security Command Center API v1beta2, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/googleapis.com/securitycenter/v1beta2/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/googleapis.com/securitycenter/v1beta2/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
