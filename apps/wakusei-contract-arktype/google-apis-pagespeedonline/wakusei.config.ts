import { defineConfig } from 'wakusei'

// PageSpeed Insights API v5, official OpenAPI spec:
// https://api.apis.guru/v2/specs/googleapis.com/pagespeedonline/v5/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/googleapis.com/pagespeedonline/v5/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
