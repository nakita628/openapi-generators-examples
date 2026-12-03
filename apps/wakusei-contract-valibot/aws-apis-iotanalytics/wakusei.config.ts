import { defineConfig } from 'wakusei'

export default defineConfig({
  // AWS IoT Analytics 2017-11-27, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/iotanalytics/2017-11-27/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/iotanalytics/2017-11-27/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
