import { defineConfig } from 'wakusei'

// AWS SecurityHub 2018-10-26, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/securityhub/2018-10-26/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/securityhub/2018-10-26/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
