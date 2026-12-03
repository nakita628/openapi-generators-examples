import { defineConfig } from 'wakusei'

// DeepL API Documentation 3.14.0, official OpenAPI spec:
// https://github.com/DeepL/openapi/blob/2b5e50f83888960923bf7c842e75ef2dbf309e96/openapi.yaml
export default defineConfig({ input: 'https://raw.githubusercontent.com/DeepL/openapi/main/openapi.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
