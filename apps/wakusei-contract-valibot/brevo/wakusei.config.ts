import { defineConfig } from 'wakusei'

// Brevo API 3.0.0, official OpenAPI spec:
// https://api.brevo.com/v3/swagger_definition_v3.yml
export default defineConfig({ input: 'https://api.brevo.com/v3/swagger_definition_v3.yml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
