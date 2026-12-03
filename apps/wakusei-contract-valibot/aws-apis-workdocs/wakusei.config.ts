import { defineConfig } from 'wakusei'

export default defineConfig({
  // Amazon WorkDocs 2016-05-01, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/workdocs/2016-05-01/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/workdocs/2016-05-01/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
