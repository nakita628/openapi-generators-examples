import { defineConfig } from 'wakusei'

export default defineConfig({
  // The Jira Cloud platform REST API 1001.0.0-SNAPSHOT, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/atlassian.com/jira/1001.0.0-SNAPSHOT/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/atlassian.com/jira/1001.0.0-SNAPSHOT/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
