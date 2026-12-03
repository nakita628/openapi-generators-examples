import { defineConfig } from 'wakusei'

export default defineConfig({
  // OpenAPI spec for ClickHouse Cloud 1.0, official OpenAPI spec:
  // https://api.clickhouse.cloud/v1
  input: 'https://api.clickhouse.cloud/v1',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
