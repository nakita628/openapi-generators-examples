import { defineConfig } from 'wakusei'

// Neutrino API 3.6.3, official OpenAPI spec:
// https://api.apis.guru/v2/specs/neutrinoapi.net/3.6.3/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/neutrinoapi.net/3.6.3/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
