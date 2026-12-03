import { defineConfig } from 'openapi-to-trpc'

// Golf v2 1.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/sportsdata.io/golf-v2/1.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/sportsdata.io/golf-v2/1.0/openapi.yaml', schema: 'valibot' })
