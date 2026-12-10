import { defineConfig } from 'wakusei'

export default defineConfig({
  // CCF Governance 5.0.2, official OpenAPI spec:
  // https://github.com/microsoft/CCF/blob/066021db988e73626c54975c57036b6e90e4a27f/doc/schemas/gov_openapi.json
  input: 'https://raw.githubusercontent.com/microsoft/CCF/main/doc/schemas/gov_openapi.json',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
