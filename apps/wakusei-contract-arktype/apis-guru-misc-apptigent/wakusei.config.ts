import { defineConfig } from 'wakusei'

export default defineConfig({
  // PowerTools Developer 2021.1.01, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/apptigent.com/2021.1.01/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/apptigent.com/2021.1.01/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
