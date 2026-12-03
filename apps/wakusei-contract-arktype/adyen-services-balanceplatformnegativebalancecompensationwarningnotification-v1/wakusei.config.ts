import { defineConfig } from 'wakusei'

// Negative balance compensation warning 1, official OpenAPI spec:
// https://github.com/Adyen/adyen-openapi/blob/7280e1fdc07c5a2464fe0b268f893df8afaa410c/json/BalancePlatformNegativeBalanceCompensationWarningNotification-v1.json
export default defineConfig({ input: 'https://raw.githubusercontent.com/Adyen/adyen-openapi/main/json/BalancePlatformNegativeBalanceCompensationWarningNotification-v1.json', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
