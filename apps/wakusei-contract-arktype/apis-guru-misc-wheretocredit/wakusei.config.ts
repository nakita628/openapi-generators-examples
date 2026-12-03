import { defineConfig } from 'wakusei'

// Where to Credit API 1.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/wheretocredit.com/1.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/wheretocredit.com/1.0/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
