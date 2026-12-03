import { defineConfig } from 'wakusei'

// IBKR 3rd Party Web API 1.0.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/interactivebrokers.com/1.0.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/interactivebrokers.com/1.0.0/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
