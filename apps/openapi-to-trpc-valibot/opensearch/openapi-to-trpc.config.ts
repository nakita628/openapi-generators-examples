import { defineConfig } from 'openapi-to-trpc'

export default defineConfig({
  // OpenSearch API Specification 0.3.0, official OpenAPI spec:
  // https://github.com/opensearch-project/opensearch-api-specification/releases/download/main-latest/opensearch-openapi.yaml
  input: 'https://github.com/opensearch-project/opensearch-api-specification/releases/download/main-latest/opensearch-openapi.yaml',
  schema: 'valibot',
})
