import { defineConfig } from 'wakusei'

export default defineConfig({
  // Mollie API 1.0.0, official OpenAPI spec:
  // https://github.com/mollie/openapi/blob/39fb7b30034d004cd4ac800e5326db6ef01a93ce/specs.yaml
  input: 'https://raw.githubusercontent.com/mollie/openapi/main/specs.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
