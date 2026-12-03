import { defineConfig } from 'wakusei'

export default defineConfig({
  // UK Parliament Search Service Live, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/parliament.uk/search/Live/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/parliament.uk/search/Live/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
