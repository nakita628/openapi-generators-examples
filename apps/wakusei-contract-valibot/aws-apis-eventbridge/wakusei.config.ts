import { defineConfig } from 'wakusei'

// Amazon EventBridge 2015-10-07, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/eventbridge/2015-10-07/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/eventbridge/2015-10-07/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
