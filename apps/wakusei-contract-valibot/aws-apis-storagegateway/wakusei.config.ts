import { defineConfig } from 'wakusei'

// AWS Storage Gateway 2013-06-30, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/storagegateway/2013-06-30/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/storagegateway/2013-06-30/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
