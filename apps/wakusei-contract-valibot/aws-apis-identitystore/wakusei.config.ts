import { defineConfig } from 'wakusei'

// AWS SSO Identity Store 2020-06-15, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/identitystore/2020-06-15/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/identitystore/2020-06-15/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
