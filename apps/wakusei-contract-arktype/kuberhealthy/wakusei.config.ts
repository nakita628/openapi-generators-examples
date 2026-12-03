import { defineConfig } from 'wakusei'

export default defineConfig({
  // Kuberhealthy API v3, official OpenAPI spec:
  // https://github.com/kuberhealthy/kuberhealthy/blob/fe1aa5697a14ad5d4115aba7cfe05a7f8df4cc3a/openapi.yaml
  input: 'https://raw.githubusercontent.com/kuberhealthy/kuberhealthy/main/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
