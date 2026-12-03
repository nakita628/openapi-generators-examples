import { defineConfig } from 'wakusei'

export default defineConfig({
  // AWS Application Cost Profiler 2020-09-10, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/applicationcostprofiler/2020-09-10/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/applicationcostprofiler/2020-09-10/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
