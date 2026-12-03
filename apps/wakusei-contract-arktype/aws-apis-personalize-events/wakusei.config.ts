import { defineConfig } from 'wakusei'

export default defineConfig({
  // Amazon Personalize Events 2018-03-22, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/personalize-events/2018-03-22/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/personalize-events/2018-03-22/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
