import { defineConfig } from 'wakusei'

export default defineConfig({
  // Adyen Stored Value API 46, official OpenAPI spec:
  // https://github.com/Adyen/adyen-openapi/blob/7280e1fdc07c5a2464fe0b268f893df8afaa410c/json/StoredValueService-v46.json
  input: 'https://raw.githubusercontent.com/Adyen/adyen-openapi/main/json/StoredValueService-v46.json',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
