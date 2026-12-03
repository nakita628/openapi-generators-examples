import { defineConfig } from 'wakusei'

export default defineConfig({
  // Eth2 key manager API Dev, official OpenAPI spec:
  // https://github.com/ethereum/keymanager-APIs/blob/2d8a02843cbf91f7ebc6274bf68a89b908019130/keymanager-oapi.yaml
  input: 'https://raw.githubusercontent.com/ethereum/keymanager-APIs/master/keymanager-oapi.yaml',
  output: '.', mode: 'contract', schema: 'arktype', template: { output: 'src/handlers' },
})
