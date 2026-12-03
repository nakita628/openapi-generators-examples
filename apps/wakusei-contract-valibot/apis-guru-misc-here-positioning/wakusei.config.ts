import { defineConfig } from 'wakusei'

export default defineConfig({
  // HERE Network Positioning API v2 2.1.1, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/here.com/positioning/2.1.1/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/here.com/positioning/2.1.1/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
