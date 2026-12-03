import { defineConfig } from 'wakusei'

export default defineConfig({
  // Brevo API 3.0.0, official OpenAPI spec:
  // https://api.brevo.com/v3/swagger_definition_v3.yml
  input: 'https://api.brevo.com/v3/swagger_definition_v3.yml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
