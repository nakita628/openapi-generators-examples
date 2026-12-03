import { defineConfig } from 'wakusei'

// Loket.nl API V2, official OpenAPI spec:
// https://api.apis.guru/v2/specs/loket.nl/V2/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/loket.nl/V2/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
