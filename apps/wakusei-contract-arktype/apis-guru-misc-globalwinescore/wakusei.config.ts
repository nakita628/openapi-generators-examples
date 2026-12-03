import { defineConfig } from 'wakusei'

export default defineConfig({
  // GlobalWineScore API Documentation 8234aab51481d37a30757d925b7f4221a659427e, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/globalwinescore.com/8234aab51481d37a30757d925b7f4221a659427e/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/globalwinescore.com/8234aab51481d37a30757d925b7f4221a659427e/openapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
