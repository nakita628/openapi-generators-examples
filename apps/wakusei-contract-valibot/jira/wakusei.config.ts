import { defineConfig } from 'wakusei'

// The Jira Cloud platform REST API 1001.0.0-SNAPSHOT-680c8d018c8a274339997f5170ef519aaef5a745, official OpenAPI spec:
// https://developer.atlassian.com/cloud/jira/platform/swagger-v3.v3.json
export default defineConfig({ input: 'https://developer.atlassian.com/cloud/jira/platform/swagger-v3.v3.json', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
