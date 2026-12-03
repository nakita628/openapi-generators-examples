import { defineConfig } from 'wakusei'

// Spinitron v2 API 1.0.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/spinitron.com/1.0.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/spinitron.com/1.0.0/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
