import { defineConfig } from 'wakusei'

// AGCO API v1, official OpenAPI spec:
// https://api.apis.guru/v2/specs/agco-ats.com/v1/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/agco-ats.com/v1/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
