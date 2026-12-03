import { defineConfig } from 'wakusei'

export default defineConfig({
  // AWS MediaConnect 2018-11-14, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/mediaconnect/2018-11-14/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/mediaconnect/2018-11-14/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
