import { defineConfig } from 'wakusei'

export default defineConfig({
  // Budibase API 3.3.0, official OpenAPI spec:
  // https://github.com/Budibase/budibase/blob/a42d63929dec8f1e5b02f2face726ff63cbe031e/packages/server/specs/openapi.yaml
  input: 'https://raw.githubusercontent.com/Budibase/budibase/master/packages/server/specs/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
