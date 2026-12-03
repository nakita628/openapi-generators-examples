import { defineConfig } from 'wakusei'

export default defineConfig({
  // Orthanc API 1.11.3, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/orthanc-server.com/1.11.3/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/orthanc-server.com/1.11.3/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
