import { defineConfig } from 'wakusei'

// Meraki Dashboard API 0.0.0-streaming, official OpenAPI spec:
// https://api.apis.guru/v2/specs/meraki.com/0.0.0-streaming/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/meraki.com/0.0.0-streaming/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
