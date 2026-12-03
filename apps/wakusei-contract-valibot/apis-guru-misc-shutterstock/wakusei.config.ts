import { defineConfig } from 'wakusei'

export default defineConfig({
  // Shutterstock API Explorer 1.1.32, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/shutterstock.com/1.1.32/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/shutterstock.com/1.1.32/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
