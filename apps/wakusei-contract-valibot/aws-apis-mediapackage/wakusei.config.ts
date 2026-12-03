import { defineConfig } from 'wakusei'

export default defineConfig({
  // AWS Elemental MediaPackage 2017-10-12, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/mediapackage/2017-10-12/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/mediapackage/2017-10-12/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
