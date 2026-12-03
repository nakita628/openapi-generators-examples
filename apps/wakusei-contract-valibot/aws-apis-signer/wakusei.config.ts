import { defineConfig } from 'wakusei'

// AWS Signer 2017-08-25, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/signer/2017-08-25/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/signer/2017-08-25/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
