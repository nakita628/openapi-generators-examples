import { defineConfig } from 'wakusei'

// WireMock 2.35.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/wiremock.org/admin/2.35.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/wiremock.org/admin/2.35.0/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
