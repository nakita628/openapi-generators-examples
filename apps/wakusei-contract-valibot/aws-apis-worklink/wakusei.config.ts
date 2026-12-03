import { defineConfig } from 'wakusei'

export default defineConfig({
  // Amazon WorkLink 2018-09-25, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/worklink/2018-09-25/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/worklink/2018-09-25/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
