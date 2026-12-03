import { defineConfig } from 'wakusei'

export default defineConfig({
  // fleet-server API 0000-00-00, official OpenAPI spec:
  // https://github.com/elastic/fleet-server/blob/ede03ba3bf59c7951a672769387f537e905a4c3e/model/openapi.yml
  input: 'https://raw.githubusercontent.com/elastic/fleet-server/main/model/openapi.yml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
