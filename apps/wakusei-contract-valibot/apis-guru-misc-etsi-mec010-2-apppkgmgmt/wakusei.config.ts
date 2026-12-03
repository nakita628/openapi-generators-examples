import { defineConfig } from 'wakusei'

export default defineConfig({
  // ETSI GS MEC 010-2 - Part 2: Application lifecycle, rules and requirements management 2.1.1, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/etsi.local/MEC010-2_AppPkgMgmt/2.1.1/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/etsi.local/MEC010-2_AppPkgMgmt/2.1.1/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
