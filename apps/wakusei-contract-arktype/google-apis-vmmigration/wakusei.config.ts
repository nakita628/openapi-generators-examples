import { defineConfig } from 'wakusei'

// VM Migration API v1alpha1, official OpenAPI spec:
// https://api.apis.guru/v2/specs/googleapis.com/vmmigration/v1alpha1/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/googleapis.com/vmmigration/v1alpha1/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
