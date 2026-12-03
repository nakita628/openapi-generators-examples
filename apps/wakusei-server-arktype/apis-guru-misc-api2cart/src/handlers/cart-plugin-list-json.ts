import { os } from '@orpc/server'
import { type } from 'arktype'
import { PluginListSchema } from '../components'

export const getCartPluginListJson = os
  .route({
    method: 'GET',
    path: '/cart.plugin.list.json',
    tags: ['cart'],
    description: 'Get list of installed plugins',
    successDescription: 'successful operation',
  })
  .input(
    type({
      'store_key?': type('string'),
      'store_id?': type('string'),
      'start?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      'result?': type({
        'all_plugins?': 'number.integer',
        'plugins?': type(PluginListSchema).array(),
      }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
