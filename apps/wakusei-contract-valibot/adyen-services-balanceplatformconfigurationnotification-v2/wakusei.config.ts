import { defineConfig } from 'wakusei'

export default defineConfig({
  // Configuration webhooks 2, official OpenAPI spec:
  // https://github.com/Adyen/adyen-openapi/blob/7280e1fdc07c5a2464fe0b268f893df8afaa410c/json/BalancePlatformConfigurationNotification-v2.json
  input: 'https://raw.githubusercontent.com/Adyen/adyen-openapi/main/json/BalancePlatformConfigurationNotification-v2.json',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
