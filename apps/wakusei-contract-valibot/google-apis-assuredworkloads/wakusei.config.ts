import { defineConfig } from 'wakusei'

export default defineConfig({
  // Assured Workloads API v1beta1, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/googleapis.com/assuredworkloads/v1beta1/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/googleapis.com/assuredworkloads/v1beta1/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
