import { defineConfig } from 'wakusei'

// Redocly Museum API 1.2.1, official OpenAPI spec:
// https://github.com/Redocly/museum-openapi-example/blob/2770b2b2e59832d245c7b0eb0badf6568d7efb53/openapi.yaml
export default defineConfig({ input: 'https://raw.githubusercontent.com/Redocly/museum-openapi-example/main/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
