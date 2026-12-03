import { defineConfig } from 'wakusei'

export default defineConfig({
  // 法令API Version 2 2.1.139, official OpenAPI spec:
  // https://laws.e-gov.go.jp/api/2/swagger-ui/lawapi-v2.yaml
  input: 'https://laws.e-gov.go.jp/api/2/swagger-ui/lawapi-v2.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
