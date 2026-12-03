import { defineConfig } from 'wakusei'

export default defineConfig({
  // The Jira Cloud platform REST API 1001.0.0-SNAPSHOT-680c8d018c8a274339997f5170ef519aaef5a745, official OpenAPI spec:
  // https://developer.atlassian.com/cloud/jira/platform/swagger-v3.v3.json
  input: 'https://developer.atlassian.com/cloud/jira/platform/swagger-v3.v3.json',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
