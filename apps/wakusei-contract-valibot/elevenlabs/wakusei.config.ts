import { defineConfig } from 'wakusei'

// ElevenLabs API Documentation 1.0, official OpenAPI spec:
// https://api.elevenlabs.io/openapi.json
export default defineConfig({ input: 'https://api.elevenlabs.io/openapi.json', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
