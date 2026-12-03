import { defineConfig } from 'wakusei'

export default defineConfig({
  // Amazon Kinesis Video Signaling Channels 2019-12-04, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/kinesis-video-signaling/2019-12-04/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/kinesis-video-signaling/2019-12-04/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
