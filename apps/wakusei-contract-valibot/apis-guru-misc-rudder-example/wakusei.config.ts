import { defineConfig } from 'wakusei'

// Rudder API 16, official OpenAPI spec:
// https://api.apis.guru/v2/specs/rudder.example.local/16/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/rudder.example.local/16/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
