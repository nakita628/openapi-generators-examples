import { defineConfig } from 'wakusei'

export default defineConfig({
  // Windmill API 1.895.0, official OpenAPI spec:
  // https://github.com/windmill-labs/windmill/blob/0ab0635b16e2e829755c441a4b3ca6ad2feeebbd/backend/windmill-api/openapi.yaml
  input: 'https://raw.githubusercontent.com/windmill-labs/windmill/main/backend/windmill-api/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
