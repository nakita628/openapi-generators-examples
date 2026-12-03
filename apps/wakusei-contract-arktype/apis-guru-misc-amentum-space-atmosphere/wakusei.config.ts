import { defineConfig } from 'wakusei'

// Atmosphere API 1.1.1, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amentum.space/atmosphere/1.1.1/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amentum.space/atmosphere/1.1.1/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
