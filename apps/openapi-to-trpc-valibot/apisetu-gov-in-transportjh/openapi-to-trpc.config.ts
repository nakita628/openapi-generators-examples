import { defineConfig } from 'openapi-to-trpc'

// Transport Department, Jharkhand 3.0.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/apisetu.gov.in/transportjh/3.0.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/apisetu.gov.in/transportjh/3.0.0/openapi.yaml', schema: 'valibot' })
