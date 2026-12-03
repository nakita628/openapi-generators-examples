import { defineConfig } from 'wakusei'

export default defineConfig({
  // Stoat API 0.16.0, official OpenAPI spec:
  // https://github.com/stoatchat/javascript-client-api/blob/a7a62830a760606818bc0acc62b28ab348c0d81b/OpenAPI.json
  input: 'https://raw.githubusercontent.com/stoatchat/javascript-client-api/main/OpenAPI.json',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
