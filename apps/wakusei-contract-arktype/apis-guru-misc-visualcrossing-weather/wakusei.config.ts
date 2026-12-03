import { defineConfig } from 'wakusei'

// Visual Crossing Weather API 4.6, official OpenAPI spec:
// https://api.apis.guru/v2/specs/visualcrossing.com/weather/4.6/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/visualcrossing.com/weather/4.6/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
