import { defineConfig } from 'wakusei'

export default defineConfig({
  // Kavita 0.9.1.24, official OpenAPI spec:
  // https://github.com/Kareadita/Kavita/blob/7fcf1085a5355a8c592d17adcfbb28b69276ae40/openapi.json
  input: 'https://raw.githubusercontent.com/Kareadita/Kavita/develop/openapi.json',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
