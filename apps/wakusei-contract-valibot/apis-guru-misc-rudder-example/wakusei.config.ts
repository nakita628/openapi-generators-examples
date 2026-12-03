import { defineConfig } from 'wakusei'

export default defineConfig({
  // Rudder API 16, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/rudder.example.local/16/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/rudder.example.local/16/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
