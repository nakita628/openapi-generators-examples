import { defineConfig } from 'wakusei'

// DoubleClick Bid Manager API v1.1, official OpenAPI spec:
// https://api.apis.guru/v2/specs/googleapis.com/doubleclickbidmanager/v1.1/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/googleapis.com/doubleclickbidmanager/v1.1/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
