import { defineConfig } from 'wakusei'

export default defineConfig({
  // Genomics API v2alpha1, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/googleapis.com/genomics/v2alpha1/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/googleapis.com/genomics/v2alpha1/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
