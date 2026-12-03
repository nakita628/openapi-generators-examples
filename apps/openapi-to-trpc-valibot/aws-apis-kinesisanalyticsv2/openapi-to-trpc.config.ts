import { defineConfig } from 'openapi-to-trpc'

export default defineConfig({
  // Amazon Kinesis Analytics 2018-05-23, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/kinesisanalyticsv2/2018-05-23/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/kinesisanalyticsv2/2018-05-23/openapi.yaml',
  schema: 'valibot',
})
