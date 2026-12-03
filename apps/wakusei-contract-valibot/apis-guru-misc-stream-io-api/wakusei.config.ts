import { defineConfig } from 'wakusei'

// Stream Chat API v79.19.1, official OpenAPI spec:
// https://api.apis.guru/v2/specs/stream-io-api.com/v79.19.1/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/stream-io-api.com/v79.19.1/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
