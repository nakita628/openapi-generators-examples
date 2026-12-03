import { defineConfig } from 'wakusei'

// Interzoid Convert Currency Rate API 1.0.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/interzoid.com/convertcurrency/1.0.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/interzoid.com/convertcurrency/1.0.0/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
