import { defineConfig } from 'wakusei'

export default defineConfig({
  // Network Management API v1beta1, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/googleapis.com/networkmanagement/v1beta1/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/googleapis.com/networkmanagement/v1beta1/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
