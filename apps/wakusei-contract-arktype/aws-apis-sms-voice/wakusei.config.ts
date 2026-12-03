import { defineConfig } from 'wakusei'

export default defineConfig({
  // Amazon Pinpoint SMS and Voice Service 2018-09-05, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/sms-voice/2018-09-05/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/sms-voice/2018-09-05/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
