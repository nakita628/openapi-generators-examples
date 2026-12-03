import { os } from '@orpc/server'
import { type } from 'arktype'
import { ModelResponseProductChildItemListSchema } from '../components'

export const getProductChildItemListJson = os
  .route({
    method: 'GET',
    path: '/product.child_item.list.json',
    tags: ['product'],
    description: 'Get child items list of specific product(s).',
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
      'params?': type('string'),
      'response_fields?': type('string'),
      'exclude?': type('string'),
      'created_from?': type('string'),
      'created_to?': type('string'),
      'modified_from?': type('string'),
      'modified_to?': type('string'),
      'product_id?': type('string'),
      'product_ids?': type('string'),
      'store_id?': type('string'),
      'lang_id?': type('string'),
      'currency_id?': type('string'),
      'avail_sale?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'report_request_id?': type('string'),
      'disable_report_cache?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    }),
  )
  .output(ModelResponseProductChildItemListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
