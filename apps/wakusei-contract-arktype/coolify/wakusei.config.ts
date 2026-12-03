import { defineConfig } from 'wakusei'

// Coolify 0.1, official OpenAPI spec:
// https://raw.githubusercontent.com/coollabsio/coolify/v4.x/openapi.yaml
export default defineConfig({ input: 'https://raw.githubusercontent.com/coollabsio/coolify/v4.x/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
