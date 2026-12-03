import { defineConfig } from 'wakusei'

export default defineConfig({
  // AivisSpeech Engine latest, official OpenAPI spec:
  // https://github.com/Aivis-Project/AivisSpeech/blob/77a3675f7b76865cfa0253ac30f41ef1dd822e27/openapi.json
  input: 'https://raw.githubusercontent.com/Aivis-Project/AivisSpeech/master/openapi.json',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
