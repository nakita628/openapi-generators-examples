import { defineConfig } from 'wakusei'

// Velo Payments APIs 2.34.63, official OpenAPI spec:
// https://api.apis.guru/v2/specs/velopayments.com/2.34.63/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/velopayments.com/2.34.63/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
