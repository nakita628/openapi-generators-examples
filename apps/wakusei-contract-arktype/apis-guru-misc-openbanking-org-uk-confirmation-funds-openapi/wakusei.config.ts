import { defineConfig } from 'wakusei'

export default defineConfig({
  // Confirmation of Funds API Specification 3.1.7, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/openbanking.org.uk/confirmation-funds-openapi/3.1.7/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/openbanking.org.uk/confirmation-funds-openapi/3.1.7/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
