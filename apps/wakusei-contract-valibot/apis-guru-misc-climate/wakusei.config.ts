import { defineConfig } from 'wakusei'

export default defineConfig({
  // Climate FieldView Platform APIs 4.0.11, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/climate.com/4.0.11/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/climate.com/4.0.11/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
