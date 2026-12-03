import { defineConfig } from 'wakusei'

export default defineConfig({
  // EC2 Image Builder 2019-12-02, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/imagebuilder/2019-12-02/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/imagebuilder/2019-12-02/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
