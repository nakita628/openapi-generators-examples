import { defineConfig } from 'wakusei'

export default defineConfig({
  // Martin 2.0.0, official OpenAPI spec:
  // https://github.com/maplibre/martin/blob/e6011271e3de61218d9583eed0f06c15f2a24e80/crates/martin/openapi.json
  input: 'https://raw.githubusercontent.com/maplibre/martin/main/crates/martin/openapi.json',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
