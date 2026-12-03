import { defineConfig } from 'wakusei'

export default defineConfig({
  // AWS RoboMaker 2018-06-29, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/robomaker/2018-06-29/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/robomaker/2018-06-29/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
