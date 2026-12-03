import { defineConfig } from 'wakusei'

export default defineConfig({
  // Canva REST APIs 2024-06-18, official OpenAPI spec:
  // https://github.com/canva-sdks/canva-connect-api-starter-kit/blob/0491ec87a65c016293410a7f6e136268d9d66d80/openapi/spec.yml
  input: 'https://raw.githubusercontent.com/canva-sdks/canva-connect-api-starter-kit/main/openapi/spec.yml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
