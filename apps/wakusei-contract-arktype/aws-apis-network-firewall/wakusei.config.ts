import { defineConfig } from 'wakusei'

// AWS Network Firewall 2020-11-12, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/network-firewall/2020-11-12/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/network-firewall/2020-11-12/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
