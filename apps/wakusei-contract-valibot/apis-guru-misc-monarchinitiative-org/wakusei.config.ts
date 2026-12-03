import { defineConfig } from 'wakusei'

export default defineConfig({
  // BioLink API 1.1.14, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/monarchinitiative.org/1.1.14/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/monarchinitiative.org/1.1.14/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
