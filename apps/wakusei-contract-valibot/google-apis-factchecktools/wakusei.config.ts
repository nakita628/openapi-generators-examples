import { defineConfig } from 'wakusei'

// Fact Check Tools API v1alpha1, official OpenAPI spec:
// https://api.apis.guru/v2/specs/googleapis.com/factchecktools/v1alpha1/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/googleapis.com/factchecktools/v1alpha1/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
