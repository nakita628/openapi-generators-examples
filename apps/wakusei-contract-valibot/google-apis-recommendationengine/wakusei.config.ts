import { defineConfig } from 'wakusei'

export default defineConfig({
  // Recommendations AI (Beta) v1beta1, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/googleapis.com/recommendationengine/v1beta1/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/googleapis.com/recommendationengine/v1beta1/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
