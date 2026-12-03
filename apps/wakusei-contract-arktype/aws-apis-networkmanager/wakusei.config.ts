import { defineConfig } from 'wakusei'

export default defineConfig({
  // AWS Network Manager 2019-07-05, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/networkmanager/2019-07-05/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/networkmanager/2019-07-05/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
