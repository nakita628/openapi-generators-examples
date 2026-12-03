import { os } from '@orpc/server'
import { type } from 'arktype'
import { ModelResponseProductAttributeListSchema } from '../components'

export const getProductAttributeListJson = os
  .route({
    method: 'GET',
    path: '/product.attribute.list.json',
    tags: ['product'],
    description: 'Get list of attributes and values.',
    successDescription: 'successful operation',
  })
  .input(
    type({
      product_id: type('string'),
      'attribute_id?': type('string'),
      'variant_id?': type('string'),
      'page_cursor?': type('string'),
      'start?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'attribute_group_id?': type('string'),
      'set_name?': type('string'),
      'lang_id?': type('string'),
      'store_id?': type('string'),
      'sort_by?': type('string'),
      'sort_direction?': type('string'),
      'params?': type('string'),
      'response_fields?': type('string'),
      'exclude?': type('string'),
    }),
  )
  .output(ModelResponseProductAttributeListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
