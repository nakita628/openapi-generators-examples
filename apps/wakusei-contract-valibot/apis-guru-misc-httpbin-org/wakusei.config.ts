import { defineConfig } from 'wakusei'

// httpbin.org 0.9.2, official OpenAPI spec:
// https://api.apis.guru/v2/specs/httpbin.org/0.9.2/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/httpbin.org/0.9.2/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
