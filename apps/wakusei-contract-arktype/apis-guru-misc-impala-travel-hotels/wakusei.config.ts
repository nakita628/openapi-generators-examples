import { defineConfig } from 'wakusei'

// Impala Hotel Booking API 1.003, official OpenAPI spec:
// https://api.apis.guru/v2/specs/impala.travel/hotels/1.003/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/impala.travel/hotels/1.003/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
