import { defineConfig } from 'wakusei'

export default defineConfig({
  // AWS CodeStar 2017-04-19, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/codestar/2017-04-19/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/codestar/2017-04-19/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
