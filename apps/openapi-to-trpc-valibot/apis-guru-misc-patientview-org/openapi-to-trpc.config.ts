import { defineConfig } from 'openapi-to-trpc'

export default defineConfig({
  // PatientView 1.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/patientview.org/1.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/patientview.org/1.0/openapi.yaml',
  schema: 'valibot',
})
