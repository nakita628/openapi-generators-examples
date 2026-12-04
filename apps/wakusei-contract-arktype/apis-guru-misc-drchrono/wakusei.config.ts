import { defineConfig } from 'wakusei'

export default defineConfig({
  // v4 (Hunt Valley), official OpenAPI spec:
  // https://api.apis.guru/v2/specs/drchrono.com/v4 (Hunt Valley)/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/drchrono.com/v4 (Hunt Valley)/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
