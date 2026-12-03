import { defineConfig } from 'wakusei'

export default defineConfig({
  // Amazon Kinesis Analytics 2015-08-14, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/kinesisanalytics/2015-08-14/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/kinesisanalytics/2015-08-14/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
