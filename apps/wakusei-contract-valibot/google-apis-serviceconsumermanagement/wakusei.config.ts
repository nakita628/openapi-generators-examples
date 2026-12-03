import { defineConfig } from 'wakusei'

export default defineConfig({
  // Service Consumer Management API v1beta1, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/googleapis.com/serviceconsumermanagement/v1beta1/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/googleapis.com/serviceconsumermanagement/v1beta1/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
