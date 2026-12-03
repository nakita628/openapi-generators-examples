import { defineConfig } from 'wakusei'

// Interzoid Zip Code Detailed Info API 1.0.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/interzoid.com/getzipinfo/1.0.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/interzoid.com/getzipinfo/1.0.0/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
