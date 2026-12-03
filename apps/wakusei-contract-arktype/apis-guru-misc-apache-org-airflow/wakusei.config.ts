import { defineConfig } from 'wakusei'

export default defineConfig({
  // Airflow API (Stable) 2.5.1, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/apache.org/airflow/2.5.1/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/apache.org/airflow/2.5.1/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
