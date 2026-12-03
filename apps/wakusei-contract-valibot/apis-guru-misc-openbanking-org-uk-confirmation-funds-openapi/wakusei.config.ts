import { defineConfig } from 'wakusei'

// Confirmation of Funds API Specification 3.1.7, official OpenAPI spec:
// https://api.apis.guru/v2/specs/openbanking.org.uk/confirmation-funds-openapi/3.1.7/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/openbanking.org.uk/confirmation-funds-openapi/3.1.7/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
