import { defineConfig } from 'wakusei'

export default defineConfig({
  // GeoDataSource Location Search 1.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/geodatasource.com/1.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/geodatasource.com/1.0/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
