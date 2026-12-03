import { defineConfig } from 'openapi-to-trpc'

export default defineConfig({
  // National Institute of Open Schooling 3.0.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/apisetu.gov.in/nios/3.0.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/apisetu.gov.in/nios/3.0.0/openapi.yaml',
  schema: 'valibot',
})
