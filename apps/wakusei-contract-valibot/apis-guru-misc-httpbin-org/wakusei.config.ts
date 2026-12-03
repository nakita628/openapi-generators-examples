import { defineConfig } from 'wakusei'

export default defineConfig({
  // httpbin.org 0.9.2, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/httpbin.org/0.9.2/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/httpbin.org/0.9.2/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
