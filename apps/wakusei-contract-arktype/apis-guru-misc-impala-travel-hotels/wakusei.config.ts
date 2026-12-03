import { defineConfig } from 'wakusei'

export default defineConfig({
  // Impala Hotel Booking API 1.003, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/impala.travel/hotels/1.003/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/impala.travel/hotels/1.003/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
