import { defineConfig } from 'wakusei'

// Open Policy Agent (OPA) REST API 0.28.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/openpolicy.local/0.28.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/openpolicy.local/0.28.0/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
