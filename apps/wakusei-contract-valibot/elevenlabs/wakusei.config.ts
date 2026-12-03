import { defineConfig } from 'wakusei'

export default defineConfig({
  // ElevenLabs API Documentation 1.0, official OpenAPI spec:
  // https://api.elevenlabs.io/openapi.json
  input: 'https://api.elevenlabs.io/openapi.json',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
