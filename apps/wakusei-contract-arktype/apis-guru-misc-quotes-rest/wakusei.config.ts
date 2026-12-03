import { defineConfig } from 'wakusei'

export default defineConfig({
  // They Said So Quotes API 3.1, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/quotes.rest/3.1/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/quotes.rest/3.1/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
