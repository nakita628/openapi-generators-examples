import { defineConfig } from 'wakusei'

export default defineConfig({
  // Computer Vision Client 2.1, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/microsoft.com/cognitiveservices-ComputerVision/2.1/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/microsoft.com/cognitiveservices-ComputerVision/2.1/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
