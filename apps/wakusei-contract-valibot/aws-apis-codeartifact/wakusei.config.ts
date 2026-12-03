import { defineConfig } from 'wakusei'

export default defineConfig({
  // CodeArtifact 2018-09-22, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/codeartifact/2018-09-22/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/codeartifact/2018-09-22/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
