import { defineConfig } from 'wakusei'

export default defineConfig({
  // Remote Settings PROD 1.22, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/mozilla.com/kinto/1.22/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/mozilla.com/kinto/1.22/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
