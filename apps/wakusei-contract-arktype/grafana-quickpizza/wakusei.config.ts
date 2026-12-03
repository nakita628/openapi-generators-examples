import { defineConfig } from 'wakusei'

// QuickPizza API 1.0.0, official OpenAPI spec:
// https://github.com/grafana/quickpizza/blob/68840258987c81f494f0d8f32d71d5b493eb826f/quickpizza-openapi.yaml
export default defineConfig({ input: 'https://raw.githubusercontent.com/grafana/quickpizza/main/quickpizza-openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
