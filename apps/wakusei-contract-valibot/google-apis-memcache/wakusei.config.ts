import { defineConfig } from 'wakusei'

export default defineConfig({
  // Cloud Memorystore for Memcached API v1beta2, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/googleapis.com/memcache/v1beta2/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/googleapis.com/memcache/v1beta2/openapi.yaml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
