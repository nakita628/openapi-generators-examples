import { defineConfig } from 'wakusei'

export default defineConfig({ input: '../../../openapi/freee-hr.json', output: '.', mode: 'server', schema: 'arktype' })
