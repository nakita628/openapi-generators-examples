import { defineConfig } from 'wakusei'

export default defineConfig({
  // GSMTasks Project API 2.4.13, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/gsmtasks.com/2.4.13/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/gsmtasks.com/2.4.13/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
