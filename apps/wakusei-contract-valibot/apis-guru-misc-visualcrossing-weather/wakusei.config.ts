import { defineConfig } from 'wakusei'

export default defineConfig({
  // Visual Crossing Weather API 4.6, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/visualcrossing.com/weather/4.6/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/visualcrossing.com/weather/4.6/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
