import { defineConfig } from 'wakusei'

export default defineConfig({
  // Business API 1.0, official OpenAPI spec:
  // https://github.com/revolut-engineering/revolut-openapi/blob/b3e6483c59484704495b61146789443fca5f9655/yaml/business.yaml
  input: 'https://raw.githubusercontent.com/revolut-engineering/revolut-openapi/master/yaml/business.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
