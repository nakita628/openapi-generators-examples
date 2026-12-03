import { os } from '@orpc/server'
import { type } from 'arktype'

export const getProductChildItemFindJson = os
  .route({
    method: 'GET',
    path: '/product.child_item.find.json',
    tags: ['product'],
    description:
      'Search product child item (bundled item or configurable product variant) in store catalog.',
    successDescription: 'successful operation',
  })
  .input(
    type({
      find_value: type('string'),
      'find_where?': type('string'),
      'find_params?': type('string'),
      'store_id?': type('string'),
    }),
  )
  .output(
    type({
      'result?': type({ 'children?': 'unknown' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
