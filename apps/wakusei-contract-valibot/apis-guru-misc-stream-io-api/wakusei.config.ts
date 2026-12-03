import { defineConfig } from 'wakusei'

export default defineConfig({
  // Stream Chat API v79.19.1, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/stream-io-api.com/v79.19.1/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/stream-io-api.com/v79.19.1/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
