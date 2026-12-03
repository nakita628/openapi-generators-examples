import { defineConfig } from 'wakusei'

export default defineConfig({
  // AWS Global Accelerator 2018-08-08, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/globalaccelerator/2018-08-08/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/globalaccelerator/2018-08-08/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
