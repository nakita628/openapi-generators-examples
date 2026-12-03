import { defineConfig } from 'wakusei'

// Lob 1.22.0, official OpenAPI spec:
// https://github.com/lob/lob-openapi/blob/3d9baefb710ae474cae38d6d5b3a28bea5859944/dist/lob-api-bundled.yml
export default defineConfig({ input: 'https://raw.githubusercontent.com/lob/lob-openapi/main/dist/lob-api-bundled.yml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
