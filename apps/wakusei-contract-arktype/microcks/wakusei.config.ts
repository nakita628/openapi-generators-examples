import { defineConfig } from 'wakusei'

export default defineConfig({
  // Microcks API v1.7 1.7.1, official OpenAPI spec:
  // https://github.com/microcks/microcks/blob/055ab5e3980343a4c56bee0abfe76121765f8b95/api/microcks-openapi-v1.7.yaml
  input: 'https://raw.githubusercontent.com/microcks/microcks/master/api/microcks-openapi-v1.7.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
