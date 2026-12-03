import { defineConfig } from 'wakusei'

// Network Connectivity API v1, official OpenAPI spec:
// https://api.apis.guru/v2/specs/googleapis.com/networkconnectivity/v1/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/googleapis.com/networkconnectivity/v1/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
