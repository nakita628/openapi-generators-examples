import { defineConfig } from 'wakusei'

// Web Security Scanner API v1beta, official OpenAPI spec:
// https://api.apis.guru/v2/specs/googleapis.com/websecurityscanner/v1beta/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/googleapis.com/websecurityscanner/v1beta/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
