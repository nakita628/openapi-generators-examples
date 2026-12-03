import { defineConfig } from 'wakusei'

export default defineConfig({
  // Figma API 0.47.0, official OpenAPI spec:
  // https://github.com/figma/rest-api-spec/blob/af027cd20aca8326a41115e4d15bbdf875158e81/openapi/openapi.yaml
  input: 'https://raw.githubusercontent.com/figma/rest-api-spec/main/openapi/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
