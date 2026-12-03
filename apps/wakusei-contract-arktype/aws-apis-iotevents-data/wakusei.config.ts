import { defineConfig } from 'wakusei'

export default defineConfig({
  // AWS IoT Events Data 2018-10-23, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/iotevents-data/2018-10-23/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/iotevents-data/2018-10-23/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
