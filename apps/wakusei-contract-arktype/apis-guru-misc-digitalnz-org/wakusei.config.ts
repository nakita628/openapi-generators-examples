import { defineConfig } from 'wakusei'

// DigitalNZ API 3, official OpenAPI spec:
// https://api.apis.guru/v2/specs/digitalnz.org/3/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/digitalnz.org/3/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
