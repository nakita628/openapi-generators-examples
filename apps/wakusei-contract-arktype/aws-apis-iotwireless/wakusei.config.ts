import { defineConfig } from 'wakusei'

// AWS IoT Wireless 2020-11-22, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/iotwireless/2020-11-22/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/iotwireless/2020-11-22/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
