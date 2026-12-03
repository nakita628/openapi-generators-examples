import { defineConfig } from 'wakusei'

export default defineConfig({
  // WireMock 2.35.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/wiremock.org/admin/2.35.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/wiremock.org/admin/2.35.0/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
