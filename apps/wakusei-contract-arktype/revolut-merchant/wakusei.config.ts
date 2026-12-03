import { defineConfig } from 'wakusei'

// Merchant API 2024-09-01, official OpenAPI spec:
// https://github.com/revolut-engineering/revolut-openapi/blob/b3e6483c59484704495b61146789443fca5f9655/yaml/merchant-2024-09-01.yaml
export default defineConfig({ input: 'https://raw.githubusercontent.com/revolut-engineering/revolut-openapi/master/yaml/merchant-2024-09-01.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
