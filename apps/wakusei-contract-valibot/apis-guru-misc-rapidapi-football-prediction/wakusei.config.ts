import { defineConfig } from 'wakusei'

export default defineConfig({
  // Football Prediction API 2, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/rapidapi.com/football-prediction/2/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/rapidapi.com/football-prediction/2/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
