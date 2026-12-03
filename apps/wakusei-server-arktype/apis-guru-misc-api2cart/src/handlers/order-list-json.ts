import { os } from '@orpc/server'
import { type } from 'arktype'
import { ModelResponseOrderListSchema } from '../components'

export const getOrderListJson = os
  .route({
    method: 'GET',
    path: '/order.list.json',
    tags: ['order'],
    description: 'Get list of orders from store.',
    successDescription: 'successful operation',
  })
  .input(
    type({
      'customer_id?': type('string'),
      'customer_email?': type('string'),
      'phone?': type('string'),
      'order_status?': type('string'),
      'order_status_ids?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'start?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_cursor?': type('string'),
      'sort_by?': type('string'),
      'sort_direction?': type('string'),
      'params?': type('string'),
      'response_fields?': type('string'),
      'exclude?': type('string'),
      'created_to?': type('string'),
      'created_from?': type('string'),
      'modified_to?': type('string'),
      'modified_from?': type('string'),
      'store_id?': type('string'),
      'ids?': type('string'),
      'order_ids?': type('string'),
      'ebay_order_status?': type('string'),
      'basket_id?': type('string'),
      'financial_status?': type('string'),
      'fulfillment_status?': type('string'),
      'shipping_method?': type('string'),
      'skip_order_ids?': type('string'),
      'since_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'is_deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shipping_country_iso3?': type('string'),
      'enable_cache?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'delivery_method?': type('string'),
      'ship_node_type?': type('string'),
      'currency_id?': type('string'),
    }),
  )
  .output(ModelResponseOrderListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
