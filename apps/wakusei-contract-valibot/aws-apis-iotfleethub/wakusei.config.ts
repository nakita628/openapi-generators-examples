import { defineConfig } from 'wakusei'

export default defineConfig({
  // AWS IoT Fleet Hub 2020-11-03, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/iotfleethub/2020-11-03/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/iotfleethub/2020-11-03/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
