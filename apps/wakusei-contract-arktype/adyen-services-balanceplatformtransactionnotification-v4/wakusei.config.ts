import { defineConfig } from 'wakusei'

export default defineConfig({
  // Transaction webhooks 4, official OpenAPI spec:
  // https://github.com/Adyen/adyen-openapi/blob/7280e1fdc07c5a2464fe0b268f893df8afaa410c/json/BalancePlatformTransactionNotification-v4.json
  input: 'https://raw.githubusercontent.com/Adyen/adyen-openapi/main/json/BalancePlatformTransactionNotification-v4.json',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
