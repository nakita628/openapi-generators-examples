import { defineConfig } from 'wakusei'

// TechPort 3.4.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/nasa.gov/asteroids neows/3.4.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/nasa.gov/asteroids neows/3.4.0/openapi.yaml', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
