import { defineConfig } from 'wakusei'

// Firewall Management Service 2018-01-01, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/fms/2018-01-01/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/fms/2018-01-01/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
