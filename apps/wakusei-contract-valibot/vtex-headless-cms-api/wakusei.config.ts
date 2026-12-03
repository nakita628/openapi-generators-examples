import { defineConfig } from 'wakusei'

export default defineConfig({
  // VTEX Headless CMS 0.31.2, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/vtex.local/Headless-CMS-API/0.31.2/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/vtex.local/Headless-CMS-API/0.31.2/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
