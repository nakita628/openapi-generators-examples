import { defineConfig } from 'wakusei'

export default defineConfig({
  // SIGNL4 API v1, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/signl4.com/v1/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/signl4.com/v1/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
