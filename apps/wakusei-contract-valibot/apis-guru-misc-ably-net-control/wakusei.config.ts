import { defineConfig } from 'wakusei'

export default defineConfig({
  // Control API v1 1.0.14, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/ably.net/control/1.0.14/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/ably.net/control/1.0.14/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
