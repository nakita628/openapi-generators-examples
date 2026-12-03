import { defineConfig } from 'openapi-to-trpc'

// Bajaj Allianz General Insurance Company Ltd. (BAGIC) 3.0.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/apisetu.gov.in/bajajallianz/3.0.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/apisetu.gov.in/bajajallianz/3.0.0/openapi.yaml', schema: 'valibot' })
