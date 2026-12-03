import { defineConfig } from 'wakusei'

export default defineConfig({
  // Ory Hydra API, official OpenAPI spec:
  // https://github.com/ory/hydra/blob/4174065ffb052799890f7480f5360a877a67ffc1/spec/api.json
  input: 'https://raw.githubusercontent.com/ory/hydra/master/spec/api.json',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
