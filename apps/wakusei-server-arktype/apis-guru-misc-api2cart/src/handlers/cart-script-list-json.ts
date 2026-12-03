import { os } from '@orpc/server'
import { type } from 'arktype'
import { ModelResponseCartScriptListSchema } from '../components'

export const getCartScriptListJson = os
  .route({
    method: 'GET',
    path: '/cart.script.list.json',
    tags: ['cart'],
    description: 'Get scripts installed to the storefront',
    successDescription: 'successful operation',
  })
  .input(
    type({
      'page_cursor?': type('string'),
      'start?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'created_from?': type('string'),
      'created_to?': type('string'),
      'modified_from?': type('string'),
      'modified_to?': type('string'),
      'script_ids?': type('string'),
      'store_id?': type('string'),
      'params?': type('string'),
      'response_fields?': type('string'),
      'exclude?': type('string'),
    }),
  )
  .output(ModelResponseCartScriptListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
