import { defineConfig } from 'wakusei'

export default defineConfig({
  // Cloud Text-to-Speech API v1beta1, official OpenAPI spec:
  // https://github.com/APIs-guru/openapi-directory/blob/f04b8d0bcd39c52e1cf3ad7a5fe744709832ae49/APIs/googleapis.com/texttospeech/v1beta1/openapi.yaml
  input: 'https://raw.githubusercontent.com/APIs-guru/openapi-directory/main/APIs/googleapis.com/texttospeech/v1beta1/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
