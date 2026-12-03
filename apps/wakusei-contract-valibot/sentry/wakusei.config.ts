import { defineConfig } from 'wakusei'

export default defineConfig({
  // API Reference v0, official OpenAPI spec:
  // https://github.com/getsentry/sentry-api-schema/blob/d8e95f7f3c95b8aa5f60983f6f2239b71ac529d6/openapi-derefed.json
  input: 'https://raw.githubusercontent.com/getsentry/sentry-api-schema/main/openapi-derefed.json',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
