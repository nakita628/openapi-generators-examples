import { defineConfig } from 'wakusei'

export default defineConfig({
  // IP2Location IP Geolocation 1.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/ip2location.com/geolocation/1.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/ip2location.com/geolocation/1.0/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
