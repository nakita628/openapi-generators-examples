import { defineConfig } from 'wakusei'

export default defineConfig({
  // Observability Intake APIs 0.1, official OpenAPI spec:
  // https://github.com/elastic/apm-server/blob/608bafa75d66e7c2df81481c5ea65dfd943e9c1b/docs/spec/openapi/bundled.yaml
  input: 'https://raw.githubusercontent.com/elastic/apm-server/main/docs/spec/openapi/bundled.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
