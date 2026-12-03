import { defineConfig } from 'wakusei'

export default defineConfig({
  // Modern Treasury v1, official OpenAPI spec:
  // https://github.com/Modern-Treasury/modern-treasury-openapi/blob/bf82875bae88b66c639b8b1b0b26a04add87b668/openapi/mt_openapi_spec_v1.yaml
  input: 'https://raw.githubusercontent.com/Modern-Treasury/modern-treasury-openapi/main/openapi/mt_openapi_spec_v1.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
