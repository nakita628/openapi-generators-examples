import { defineConfig } from 'wakusei'

// Vehicle Enquiry API 1.1.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/api.gov.uk/vehicle-enquiry/1.1.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/api.gov.uk/vehicle-enquiry/1.1.0/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
