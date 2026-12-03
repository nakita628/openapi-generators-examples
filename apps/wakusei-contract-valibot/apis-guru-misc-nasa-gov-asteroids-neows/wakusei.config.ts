import { defineConfig } from 'wakusei'

export default defineConfig({
  // TechPort 3.4.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/nasa.gov/asteroids neows/3.4.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/nasa.gov/asteroids neows/3.4.0/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
