import { defineConfig } from 'wakusei'

// They Said So Quotes API 3.1, official OpenAPI spec:
// https://api.apis.guru/v2/specs/quotes.rest/3.1/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/quotes.rest/3.1/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
