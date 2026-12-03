import { defineConfig } from 'wakusei'

export default defineConfig({
  // Authorization webhooks 4, official OpenAPI spec:
  // https://github.com/Adyen/adyen-openapi/blob/7280e1fdc07c5a2464fe0b268f893df8afaa410c/json/BalancePlatformRelayedAuthorisationNotification-v4.json
  input: 'https://raw.githubusercontent.com/Adyen/adyen-openapi/main/json/BalancePlatformRelayedAuthorisationNotification-v4.json',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
