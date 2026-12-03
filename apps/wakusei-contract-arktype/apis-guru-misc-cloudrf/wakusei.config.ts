import { defineConfig } from 'wakusei'

// Cloud-RF API 2.0.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/cloudrf.com/2.0.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/cloudrf.com/2.0.0/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
