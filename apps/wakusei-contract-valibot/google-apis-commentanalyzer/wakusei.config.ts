import { defineConfig } from 'wakusei'

export default defineConfig({
  // Perspective Comment Analyzer API v1alpha1, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/googleapis.com/commentanalyzer/v1alpha1/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/googleapis.com/commentanalyzer/v1alpha1/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
