import { defineConfig } from 'wakusei'

// Listmonk 1.0.0, official OpenAPI spec:
// https://github.com/knadh/listmonk/blob/14035ecb4d7381cfe8c02338d284e1c8f86fcde2/docs/swagger/collections.yaml
export default defineConfig({ input: 'https://raw.githubusercontent.com/knadh/listmonk/master/docs/swagger/collections.yaml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
