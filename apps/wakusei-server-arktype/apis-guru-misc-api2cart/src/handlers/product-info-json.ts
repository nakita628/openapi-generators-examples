import { os } from '@orpc/server'
import { type } from 'arktype'
import { ProductSchema } from '../components'

export const getProductInfoJson = os
  .route({
    method: 'GET',
    path: '/product.info.json',
    tags: ['product'],
    description: 'Get product info about product ID *** or specify other product ID.',
    successDescription: 'successful operation',
  })
  .input(
    type({
      id: type('string'),
      'params?': type('string'),
      'response_fields?': type('string'),
      'exclude?': type('string'),
      'store_id?': type('string'),
      'lang_id?': type('string'),
      'currency_id?': type('string'),
      'report_request_id?': type('string'),
      'disable_report_cache?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    }),
  )
  .output(
    type({
      'result?': ProductSchema,
      'return_code?': 'number.integer',
      'return_message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
