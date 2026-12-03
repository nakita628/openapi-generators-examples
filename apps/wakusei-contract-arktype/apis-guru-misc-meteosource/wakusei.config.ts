import { defineConfig } from 'wakusei'

export default defineConfig({
  // Interactive documentation for your Premium plan v1, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/meteosource.com/v1/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/meteosource.com/v1/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
