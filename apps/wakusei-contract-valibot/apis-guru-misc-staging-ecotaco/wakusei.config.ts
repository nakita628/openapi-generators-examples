import { defineConfig } from 'wakusei'

export default defineConfig({
  // api.ecota.co v2 1.0.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/staging-ecotaco.com/1.0.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/staging-ecotaco.com/1.0.0/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
