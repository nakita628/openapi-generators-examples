import { defineConfig } from 'wakusei'

export default defineConfig({
  // Overseerr API 1.0.0, official OpenAPI spec:
  // https://github.com/sct/overseerr/blob/98ea135f2d370faba0362d259fccf51d8fd44a16/overseerr-api.yml
  input: 'https://raw.githubusercontent.com/sct/overseerr/develop/overseerr-api.yml',
  output: '.', mode: 'contract', schema: 'valibot', template: { output: 'src/handlers' },
})
