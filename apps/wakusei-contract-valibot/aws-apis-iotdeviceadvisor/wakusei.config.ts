import { defineConfig } from 'wakusei'

export default defineConfig({
  // AWS IoT Core Device Advisor 2020-09-18, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/iotdeviceadvisor/2020-09-18/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/iotdeviceadvisor/2020-09-18/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
