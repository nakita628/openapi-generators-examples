import { defineConfig } from 'wakusei'

// Genomics API v2alpha1, official OpenAPI spec:
// https://api.apis.guru/v2/specs/googleapis.com/genomics/v2alpha1/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/googleapis.com/genomics/v2alpha1/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
