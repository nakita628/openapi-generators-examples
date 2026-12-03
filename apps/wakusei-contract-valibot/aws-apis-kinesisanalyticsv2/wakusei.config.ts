import { defineConfig } from 'wakusei'

export default defineConfig({
  // Amazon Kinesis Analytics 2018-05-23, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/kinesisanalyticsv2/2018-05-23/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/kinesisanalyticsv2/2018-05-23/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
