import { defineConfig } from 'wakusei'

export default defineConfig({
  // IP2WHOIS Domain Lookup 1.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/ip2whois.com/1.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/ip2whois.com/1.0/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
