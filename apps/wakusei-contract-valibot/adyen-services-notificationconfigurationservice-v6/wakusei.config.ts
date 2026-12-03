import { defineConfig } from 'wakusei'

export default defineConfig({
  // Notification Configuration API 6, official OpenAPI spec:
  // https://github.com/Adyen/adyen-openapi/blob/7280e1fdc07c5a2464fe0b268f893df8afaa410c/json/NotificationConfigurationService-v6.json
  input: 'https://raw.githubusercontent.com/Adyen/adyen-openapi/main/json/NotificationConfigurationService-v6.json',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
