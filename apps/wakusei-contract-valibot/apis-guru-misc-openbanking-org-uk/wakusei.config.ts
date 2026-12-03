import { defineConfig } from 'wakusei'

// Open Data API v1.3, official OpenAPI spec:
// https://api.apis.guru/v2/specs/openbanking.org.uk/v1.3/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/openbanking.org.uk/v1.3/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
