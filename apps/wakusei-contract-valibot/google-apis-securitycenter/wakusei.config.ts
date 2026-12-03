import { defineConfig } from 'wakusei'

// Security Command Center API v1beta2, official OpenAPI spec:
// https://api.apis.guru/v2/specs/googleapis.com/securitycenter/v1beta2/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/googleapis.com/securitycenter/v1beta2/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
