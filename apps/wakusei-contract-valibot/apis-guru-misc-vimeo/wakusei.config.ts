import { defineConfig } from 'wakusei'

export default defineConfig({
  // Vimeo 3.4, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/vimeo.com/3.4/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/vimeo.com/3.4/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
