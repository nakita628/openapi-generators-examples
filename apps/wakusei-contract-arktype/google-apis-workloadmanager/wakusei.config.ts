import { defineConfig } from 'wakusei'

// Workload Manager API v1, official OpenAPI spec:
// https://api.apis.guru/v2/specs/googleapis.com/workloadmanager/v1/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/googleapis.com/workloadmanager/v1/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
