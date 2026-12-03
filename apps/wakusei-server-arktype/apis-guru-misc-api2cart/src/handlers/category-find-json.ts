import { os } from '@orpc/server'
import { type } from 'arktype'

export const getCategoryFindJson = os
  .route({
    method: 'GET',
    path: '/category.find.json',
    tags: ['category'],
    description: 'Search category in store. "Laptop" is specified here by default.',
    successDescription: 'successful operation',
  })
  .input(
    type({
      find_value: type('string'),
      'find_where?': type('string'),
      'find_params?': type('string'),
      'store_id?': type('string'),
      'lang_id?': type('string'),
    }),
  )
  .output(
    type({
      'result?': type({
        'category?': type(
          type({ 'description?': 'string', 'id?': 'string', 'name?': 'string' }),
        ).array(),
      }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
