import { defineConfig } from 'wakusei'

// AWS X-Ray 2016-04-12, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/xray/2016-04-12/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/xray/2016-04-12/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
