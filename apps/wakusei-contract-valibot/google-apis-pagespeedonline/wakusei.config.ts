import { defineConfig } from 'wakusei'

export default defineConfig({
  // PageSpeed Insights API v5, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/googleapis.com/pagespeedonline/v5/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/googleapis.com/pagespeedonline/v5/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
