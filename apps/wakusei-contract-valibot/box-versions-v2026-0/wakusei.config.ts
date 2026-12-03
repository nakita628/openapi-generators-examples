import { defineConfig } from 'wakusei'

export default defineConfig({
  // Box Platform API 2026.0, official OpenAPI spec:
  // https://github.com/box/box-openapi/blob/6bacaf55a34eee0000635ae3f03b02248f3cec58/openapi/openapi-v2026.0.json
  input: 'https://raw.githubusercontent.com/box/box-openapi/main/openapi/openapi-v2026.0.json',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
