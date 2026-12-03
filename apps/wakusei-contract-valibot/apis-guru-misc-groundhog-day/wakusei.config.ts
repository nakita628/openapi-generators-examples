import { defineConfig } from 'wakusei'

export default defineConfig({
  // Groundhog Day API 1.2.1, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/groundhog-day.com/1.2.1/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/groundhog-day.com/1.2.1/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
