import { defineConfig } from 'wakusei'

export default defineConfig({
  // Amazon EventBridge 2015-10-07, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/eventbridge/2015-10-07/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/eventbridge/2015-10-07/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
