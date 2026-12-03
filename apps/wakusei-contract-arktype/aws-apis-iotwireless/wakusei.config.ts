import { defineConfig } from 'wakusei'

export default defineConfig({
  // AWS IoT Wireless 2020-11-22, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/iotwireless/2020-11-22/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/iotwireless/2020-11-22/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
