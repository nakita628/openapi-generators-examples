import { defineConfig } from 'wakusei'

export default defineConfig({
  // AWS IoT Events 2018-07-27, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/iotevents/2018-07-27/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/iotevents/2018-07-27/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
