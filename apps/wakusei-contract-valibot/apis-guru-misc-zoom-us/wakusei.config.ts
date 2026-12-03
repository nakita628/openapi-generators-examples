import { defineConfig } from 'wakusei'

export default defineConfig({
  // Zoom API 2.0.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/zoom.us/2.0.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/zoom.us/2.0.0/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
