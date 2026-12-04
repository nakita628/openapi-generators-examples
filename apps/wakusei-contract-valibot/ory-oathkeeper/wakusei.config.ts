import { defineConfig } from 'wakusei'

export default defineConfig({
  // Ory Oathkeeper API, official OpenAPI spec:
  // https://github.com/ory/oathkeeper/blob/ab46001dc7d772710066c544aeb4e1a4f78e5f6f/spec/api.json
  input: 'https://raw.githubusercontent.com/ory/oathkeeper/master/spec/api.json',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
