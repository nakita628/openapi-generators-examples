import { defineConfig } from 'wakusei'

// Orthanc API 1.11.3, official OpenAPI spec:
// https://api.apis.guru/v2/specs/orthanc-server.com/1.11.3/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/orthanc-server.com/1.11.3/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
