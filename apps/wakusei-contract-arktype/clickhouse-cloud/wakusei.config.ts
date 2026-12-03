import { defineConfig } from 'wakusei'

// OpenAPI spec for ClickHouse Cloud 1.0, official OpenAPI spec:
// https://api.clickhouse.cloud/v1
export default defineConfig({ input: 'https://api.clickhouse.cloud/v1', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
