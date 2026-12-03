import { defineConfig } from 'wakusei'

export default defineConfig({
  // Chatwoot 1.1.0, official OpenAPI spec:
  // https://github.com/chatwoot/chatwoot/blob/1d5c836c8fb5f4b53904677864bc9dea8f416222/swagger/swagger.json
  input: 'https://raw.githubusercontent.com/chatwoot/chatwoot/develop/swagger/swagger.json',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
