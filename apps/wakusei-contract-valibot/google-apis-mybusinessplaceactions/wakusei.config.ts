import { defineConfig } from 'wakusei'

// My Business Place Actions API v1, official OpenAPI spec:
// https://api.apis.guru/v2/specs/googleapis.com/mybusinessplaceactions/v1/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/googleapis.com/mybusinessplaceactions/v1/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
