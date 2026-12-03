import { defineConfig } from 'wakusei'

// UK Parliament Search Service Live, official OpenAPI spec:
// https://api.apis.guru/v2/specs/parliament.uk/search/Live/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/parliament.uk/search/Live/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
