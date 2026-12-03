import { defineConfig } from 'wakusei'

export default defineConfig({
  // Workflow Executions API v1beta, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/googleapis.com/workflowexecutions/v1beta/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/googleapis.com/workflowexecutions/v1beta/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
