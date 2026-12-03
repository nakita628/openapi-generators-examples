import { defineConfig } from 'wakusei'

export default defineConfig({
  // Amazon Mechanical Turk 2017-01-17, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/mturk-requester/2017-01-17/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/mturk-requester/2017-01-17/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
