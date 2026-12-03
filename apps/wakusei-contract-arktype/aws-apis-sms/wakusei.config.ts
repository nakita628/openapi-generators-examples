import { defineConfig } from 'wakusei'

export default defineConfig({
  // AWS Server Migration Service 2016-10-24, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/sms/2016-10-24/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/sms/2016-10-24/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
