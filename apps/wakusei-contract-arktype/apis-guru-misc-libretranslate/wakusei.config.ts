import { defineConfig } from 'wakusei'

export default defineConfig({
  // LibreTranslate 1.3.9, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/libretranslate.local/1.3.9/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/libretranslate.local/1.3.9/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
