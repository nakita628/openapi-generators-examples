import { defineConfig } from 'wakusei'

export default defineConfig({
  // Swiss NextGen Banking API-Framework 1.3.8_2020-12-14 - Swiss edition 1.3.8.1-CH, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/openbankingproject.ch/1.3.8_2020-12-14 - Swiss edition 1.3.8.1-CH/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/openbankingproject.ch/1.3.8_2020-12-14 - Swiss edition 1.3.8.1-CH/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
