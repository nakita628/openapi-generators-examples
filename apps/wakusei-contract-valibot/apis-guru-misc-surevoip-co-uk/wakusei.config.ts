import { defineConfig } from 'wakusei'

export default defineConfig({
  // The SureVoIP RESTful API 9dcb0dc8, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/surevoip.co.uk/9dcb0dc8/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/surevoip.co.uk/9dcb0dc8/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
