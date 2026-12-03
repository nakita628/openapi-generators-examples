import { defineConfig } from 'wakusei'

export default defineConfig({
  // agentOS Api V2, Customer Login Call Group v2-customer, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/letmc.com/customer/v2-customer/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/letmc.com/customer/v2-customer/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
