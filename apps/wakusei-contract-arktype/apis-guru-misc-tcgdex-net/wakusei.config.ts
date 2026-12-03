import { defineConfig } from 'wakusei'

// TCGdex API 2.0.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/tcgdex.net/2.0.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/tcgdex.net/2.0.0/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
