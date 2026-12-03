import { defineConfig } from 'wakusei'

export default defineConfig({
  // Open Data API v1.3, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/openbanking.org.uk/v1.3/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/openbanking.org.uk/v1.3/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
