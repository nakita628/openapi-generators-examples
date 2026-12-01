import { defineConfig } from 'wakusei'

export default defineConfig({ input: '../../../openapi/line-shop.yaml', output: '.', mode: 'server', schema: 'arktype' })
