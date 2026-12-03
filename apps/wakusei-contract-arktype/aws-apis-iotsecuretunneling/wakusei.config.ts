import { defineConfig } from 'wakusei'

export default defineConfig({
  // AWS IoT Secure Tunneling 2018-10-05, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/iotsecuretunneling/2018-10-05/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/iotsecuretunneling/2018-10-05/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
