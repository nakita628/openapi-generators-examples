import { defineConfig } from 'wakusei'

export default defineConfig({ input: '../../../openapi/line-shop.yaml', output: '.', mode: 'contract', schema: 'zod', template: { output: 'src/handlers' } })
