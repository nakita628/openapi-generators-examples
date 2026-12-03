import { defineConfig } from 'wakusei'

export default defineConfig({
  // Amazon Elastic File System 2015-02-01, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/elasticfilesystem/2015-02-01/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/elasticfilesystem/2015-02-01/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
