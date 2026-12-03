import { defineConfig } from 'wakusei'

// Control API v1 1.0.14, official OpenAPI spec:
// https://api.apis.guru/v2/specs/ably.net/control/1.0.14/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/ably.net/control/1.0.14/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
