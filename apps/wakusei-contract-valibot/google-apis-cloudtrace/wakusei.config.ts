import { defineConfig } from 'wakusei'

export default defineConfig({
  // Cloud Trace API v2beta1, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/googleapis.com/cloudtrace/v2beta1/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/googleapis.com/cloudtrace/v2beta1/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
