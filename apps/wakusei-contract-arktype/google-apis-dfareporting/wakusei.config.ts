import { defineConfig } from 'wakusei'

// Campaign Manager 360 API v3.4, official OpenAPI spec:
// https://api.apis.guru/v2/specs/googleapis.com/dfareporting/v3.4/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/googleapis.com/dfareporting/v3.4/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
