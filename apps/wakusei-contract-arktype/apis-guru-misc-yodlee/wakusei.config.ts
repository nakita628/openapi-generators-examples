import { defineConfig } from 'wakusei'

// Yodlee Core APIs 1.1.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/yodlee.com/1.1.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/yodlee.com/1.1.0/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
