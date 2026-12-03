import { defineConfig } from 'wakusei'

export default defineConfig({
  // Unity Catalog API 0.1, official OpenAPI spec:
  // https://github.com/unitycatalog/unitycatalog/blob/526d37efea3dc324bb0d651392d300c269ed1ebe/api/all.yaml
  input: 'https://raw.githubusercontent.com/unitycatalog/unitycatalog/main/api/all.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
