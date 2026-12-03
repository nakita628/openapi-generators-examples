import { defineConfig } from 'wakusei'

export default defineConfig({
  // Firebase ML API v1beta2, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/googleapis.com/firebaseml/v1beta2/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/googleapis.com/firebaseml/v1beta2/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
