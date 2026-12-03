import { defineConfig } from 'wakusei'

// Mist API 0.36.1, official OpenAPI spec:
// https://api.apis.guru/v2/specs/mist.com/0.36.1/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/mist.com/0.36.1/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
