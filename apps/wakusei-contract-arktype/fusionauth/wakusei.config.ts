import { defineConfig } from 'wakusei'

export default defineConfig({
  // FusionAuth API 1.70.0, official OpenAPI spec:
  // https://github.com/FusionAuth/fusionauth-openapi/blob/f9889ee0457daa76749aff68213c23d6c18d1930/openapi.yaml
  input: 'https://raw.githubusercontent.com/FusionAuth/fusionauth-openapi/main/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
