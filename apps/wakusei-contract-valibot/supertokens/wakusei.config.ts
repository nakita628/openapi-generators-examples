import { defineConfig } from 'wakusei'

export default defineConfig({
  // Core Driver Interface 5.2.0, official OpenAPI spec:
  // https://github.com/supertokens/core-driver-interface/blob/7d6da70ed644b10a1f65ba4b127f45a3e3d3e47c/api_spec.yaml
  input: 'https://raw.githubusercontent.com/supertokens/core-driver-interface/master/api_spec.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
