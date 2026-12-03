import { defineConfig } from 'wakusei'

// BIN Lookup API 1.0.0-oas3, official OpenAPI spec:
// https://api.apis.guru/v2/specs/bintable.com/1.0.0-oas3/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/bintable.com/1.0.0-oas3/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
