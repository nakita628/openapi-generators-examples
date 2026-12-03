import { defineConfig } from 'wakusei'

export default defineConfig({
  // Meraki Dashboard API 0.0.0-streaming, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/meraki.com/0.0.0-streaming/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/meraki.com/0.0.0-streaming/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
