import { defineConfig } from 'wakusei'

// SAS Portal API v1alpha1, official OpenAPI spec:
// https://api.apis.guru/v2/specs/googleapis.com/sasportal/v1alpha1/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/googleapis.com/sasportal/v1alpha1/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
