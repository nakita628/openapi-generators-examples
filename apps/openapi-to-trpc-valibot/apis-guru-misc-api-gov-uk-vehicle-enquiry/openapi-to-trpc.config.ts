import { defineConfig } from 'openapi-to-trpc'

export default defineConfig({
  // Vehicle Enquiry API 1.1.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/api.gov.uk/vehicle-enquiry/1.1.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/api.gov.uk/vehicle-enquiry/1.1.0/openapi.yaml',
  schema: 'valibot',
})
