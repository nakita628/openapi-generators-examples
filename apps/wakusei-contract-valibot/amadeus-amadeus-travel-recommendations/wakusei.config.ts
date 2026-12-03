import { defineConfig } from 'wakusei'

export default defineConfig({
  // Travel Recommendations API 1.0.3, official OpenAPI spec:
  // https://github.com/APIs-guru/openapi-directory/blob/f04b8d0bcd39c52e1cf3ad7a5fe744709832ae49/APIs/amadeus.com/amadeus-travel-recommendations/1.0.3/openapi.yaml
  input: 'https://raw.githubusercontent.com/APIs-guru/openapi-directory/main/APIs/amadeus.com/amadeus-travel-recommendations/1.0.3/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
