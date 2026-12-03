import { defineConfig } from 'wakusei'

// NamSor API v2 2.0.24, official OpenAPI spec:
// https://api.apis.guru/v2/specs/namsor.com/2.0.24/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/namsor.com/2.0.24/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
