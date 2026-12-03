import { defineConfig } from 'wakusei'

export default defineConfig({
  // Ory Identities API, official OpenAPI spec:
  // https://github.com/ory/kratos/blob/b86338da04a040247a07f46100a86dcfb3875909/spec/api.json
  input: 'https://raw.githubusercontent.com/ory/kratos/master/spec/api.json',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
