import { defineConfig } from 'wakusei'

export default defineConfig({
  // AWS CloudHSM V2 2017-04-28, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/cloudhsmv2/2017-04-28/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/cloudhsmv2/2017-04-28/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
