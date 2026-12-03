import { defineConfig } from 'wakusei'

// LibreTranslate 1.3.9, official OpenAPI spec:
// https://api.apis.guru/v2/specs/libretranslate.local/1.3.9/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/libretranslate.local/1.3.9/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
