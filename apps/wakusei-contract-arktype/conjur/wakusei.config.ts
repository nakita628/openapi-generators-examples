import { defineConfig } from 'wakusei'

export default defineConfig({
  // Conjur 5.3.2, official OpenAPI spec:
  // https://github.com/cyberark/conjur-openapi-spec/blob/90442c4db65695666f1c5545824c76968c5a7339/spec/openapi.yml
  input: 'https://raw.githubusercontent.com/cyberark/conjur-openapi-spec/main/spec/openapi.yml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
