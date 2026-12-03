import { defineConfig } from 'wakusei'

// Ory Hydra API, official OpenAPI spec:
// https://github.com/ory/hydra/blob/4174065ffb052799890f7480f5360a877a67ffc1/spec/api.json
export default defineConfig({ input: 'https://raw.githubusercontent.com/ory/hydra/master/spec/api.json', output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' } })
