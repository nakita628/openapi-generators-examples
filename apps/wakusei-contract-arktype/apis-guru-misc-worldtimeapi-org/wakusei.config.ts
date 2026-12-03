import { defineConfig } from 'wakusei'

export default defineConfig({
  // World Time API 20210108, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/worldtimeapi.org/20210108/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/worldtimeapi.org/20210108/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
