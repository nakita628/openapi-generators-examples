import { defineConfig } from 'openapi-to-trpc'

export default defineConfig({
  // ICICI Prudential Life Insurance Company Ltd 3.0.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/apisetu.gov.in/iciciprulife/3.0.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/apisetu.gov.in/iciciprulife/3.0.0/openapi.yaml',
  schema: 'valibot',
})
