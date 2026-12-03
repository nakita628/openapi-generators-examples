import { defineConfig } from 'wakusei'

// GererMesAffaires {REST:API} 1.0.6, official OpenAPI spec:
// https://api.apis.guru/v2/specs/gerermesaffaires.com/1.0.6/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/gerermesaffaires.com/1.0.6/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
