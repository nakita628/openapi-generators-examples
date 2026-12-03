import { defineConfig } from 'wakusei'

export default defineConfig({
  // Amazon Managed Blockchain 2018-09-24, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/managedblockchain/2018-09-24/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/managedblockchain/2018-09-24/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
