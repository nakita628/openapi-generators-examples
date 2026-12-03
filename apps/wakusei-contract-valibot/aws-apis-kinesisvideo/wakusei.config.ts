import { defineConfig } from 'wakusei'

export default defineConfig({
  // Amazon Kinesis Video Streams 2017-09-30, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/kinesisvideo/2017-09-30/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/kinesisvideo/2017-09-30/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
