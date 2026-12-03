import { defineConfig } from 'wakusei'

export default defineConfig({
  // App Components 0.1, official OpenAPI spec:
  // https://github.com/Asana/openapi/blob/f17a201c105741d3c7e3c6f36289b21b152f2faf/defs/app_components_oas.yaml
  input: 'https://raw.githubusercontent.com/Asana/openapi/master/defs/app_components_oas.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
