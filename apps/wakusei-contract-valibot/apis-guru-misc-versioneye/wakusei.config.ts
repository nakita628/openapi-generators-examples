import { defineConfig } from 'wakusei'

export default defineConfig({
  // API V1 v1, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/versioneye.com/v1/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/versioneye.com/v1/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
