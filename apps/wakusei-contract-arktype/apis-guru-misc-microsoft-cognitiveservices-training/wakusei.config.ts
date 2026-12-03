import { defineConfig } from 'wakusei'

export default defineConfig({
  // Custom Vision Training Client 3.2, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/microsoft.com/cognitiveservices-Training/3.2/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/microsoft.com/cognitiveservices-Training/3.2/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
