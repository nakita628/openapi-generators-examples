import { defineConfig } from 'wakusei'

// 0.0.1, official OpenAPI spec:
// https://github.com/temporalio/api/blob/8e0453c3a17693d7abb78853c3ccccf0c632e782/openapi/openapiv3.yaml
export default defineConfig({ input: 'https://raw.githubusercontent.com/temporalio/api/master/openapi/openapiv3.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
