import { defineConfig } from 'wakusei'

// Cloud Profiler API v2, official OpenAPI spec:
// https://api.apis.guru/v2/specs/googleapis.com/cloudprofiler/v2/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/googleapis.com/cloudprofiler/v2/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
