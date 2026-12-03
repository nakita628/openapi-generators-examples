import { defineConfig } from 'wakusei'

export default defineConfig({
  // Amazon AppConfig 2019-10-09, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/appconfig/2019-10-09/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/appconfig/2019-10-09/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
