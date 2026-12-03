import { defineConfig } from 'wakusei'

export default defineConfig({
  // Amazon Elastic Transcoder 2012-09-25, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/elastictranscoder/2012-09-25/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/elastictranscoder/2012-09-25/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
