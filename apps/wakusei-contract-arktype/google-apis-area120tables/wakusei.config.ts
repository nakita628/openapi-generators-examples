import { defineConfig } from 'wakusei'

// Area120 Tables API v1alpha1, official OpenAPI spec:
// https://api.apis.guru/v2/specs/googleapis.com/area120tables/v1alpha1/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/googleapis.com/area120tables/v1alpha1/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
