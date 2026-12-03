import { defineConfig } from 'wakusei'

// Geocoder REST API 2.0.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/gov.bc.ca/geocoder/2.0.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/gov.bc.ca/geocoder/2.0.0/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
