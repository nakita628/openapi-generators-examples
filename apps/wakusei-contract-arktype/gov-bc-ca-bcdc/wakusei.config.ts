import { defineConfig } from 'wakusei'

export default defineConfig({
  // BC Data Catalogue API 3.0.1, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/gov.bc.ca/bcdc/3.0.1/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/gov.bc.ca/bcdc/3.0.1/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
