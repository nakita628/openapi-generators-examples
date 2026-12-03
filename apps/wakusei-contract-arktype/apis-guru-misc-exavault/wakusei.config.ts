import { defineConfig } from 'wakusei'

// ExaVault 2.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/exavault.com/2.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/exavault.com/2.0/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
