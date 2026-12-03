import { defineConfig } from 'wakusei'

export default defineConfig({
  // AWS Ground Station 2019-05-23, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/groundstation/2019-05-23/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/groundstation/2019-05-23/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
