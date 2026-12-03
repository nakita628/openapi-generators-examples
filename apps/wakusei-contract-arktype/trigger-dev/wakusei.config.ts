import { defineConfig } from 'wakusei'

// Trigger.dev API 1.0.0, official OpenAPI spec:
// https://github.com/triggerdotdev/trigger.dev/blob/17de59a7274a83e25a28103c5758d77bc7490f20/docs/openapi.yml
export default defineConfig({ input: 'https://raw.githubusercontent.com/triggerdotdev/trigger.dev/main/docs/openapi.yml', output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' } })
