import { defineConfig } from 'wakusei'

// HHS Media Services API 2, official OpenAPI spec:
// https://api.apis.guru/v2/specs/hhs.gov/2/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/hhs.gov/2/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
