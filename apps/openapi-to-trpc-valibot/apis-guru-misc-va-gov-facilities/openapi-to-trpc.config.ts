import { defineConfig } from 'openapi-to-trpc'

// VA Facilities 0.0.1, official OpenAPI spec:
// https://api.apis.guru/v2/specs/va.gov/facilities/0.0.1/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/va.gov/facilities/0.0.1/openapi.yaml', schema: 'valibot' })
