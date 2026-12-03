import { defineConfig } from 'wakusei'

export default defineConfig({
  // AWS Elemental MediaConvert 2017-08-29, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/mediaconvert/2017-08-29/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/mediaconvert/2017-08-29/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
