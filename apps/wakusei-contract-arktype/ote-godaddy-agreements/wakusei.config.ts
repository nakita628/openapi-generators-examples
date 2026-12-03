import { defineConfig } from 'wakusei'

// 1.0.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/ote-godaddy.com/agreements/1.0.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/ote-godaddy.com/agreements/1.0.0/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
