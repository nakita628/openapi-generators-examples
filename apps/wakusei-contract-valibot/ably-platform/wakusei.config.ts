import { defineConfig } from 'wakusei'

export default defineConfig({
  // Platform API 1.1.1, official OpenAPI spec:
  // https://github.com/ably/open-specs/blob/98111bb20075c1beba3b66412d0c7791cbd0f168/definitions/platform-v1.yaml
  input: 'https://raw.githubusercontent.com/ably/open-specs/main/definitions/platform-v1.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
