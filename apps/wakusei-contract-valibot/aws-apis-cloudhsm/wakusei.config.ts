import { defineConfig } from 'wakusei'

export default defineConfig({
  // Amazon CloudHSM 2014-05-30, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/cloudhsm/2014-05-30/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/cloudhsm/2014-05-30/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
