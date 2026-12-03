import { defineConfig } from 'wakusei'

export default defineConfig({
  // Coolify 0.1, official OpenAPI spec:
  // https://raw.githubusercontent.com/coollabsio/coolify/v4.x/openapi.yaml
  input: 'https://raw.githubusercontent.com/coollabsio/coolify/v4.x/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
