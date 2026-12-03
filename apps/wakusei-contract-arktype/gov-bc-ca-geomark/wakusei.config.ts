import { defineConfig } from 'wakusei'

export default defineConfig({
  // GeoMark Web Service REST API 4.1.2, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/gov.bc.ca/geomark/4.1.2/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/gov.bc.ca/geomark/4.1.2/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
