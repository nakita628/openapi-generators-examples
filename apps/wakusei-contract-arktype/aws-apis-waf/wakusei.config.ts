import { defineConfig } from 'wakusei'

export default defineConfig({
  // AWS WAF 2015-08-24, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/waf/2015-08-24/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/waf/2015-08-24/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
