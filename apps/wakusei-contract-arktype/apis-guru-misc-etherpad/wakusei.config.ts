import { defineConfig } from 'wakusei'

// Etherpad API 1.2.15, official OpenAPI spec:
// https://api.apis.guru/v2/specs/etherpad.local/1.2.15/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/etherpad.local/1.2.15/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
