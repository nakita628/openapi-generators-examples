import { os } from '@orpc/server'
import { type } from 'arktype'

export const getCategoryCountJson = os
  .route({
    method: 'GET',
    path: '/category.count.json',
    tags: ['category'],
    description: 'Count categories in store.',
    successDescription: 'successful operation',
  })
  .input(
    type({
      'parent_id?': type('string'),
      'store_id?': type('string'),
      'lang_id?': type('string'),
      'created_from?': type('string'),
      'created_to?': type('string'),
      'modified_from?': type('string'),
      'modified_to?': type('string'),
      'avail?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(
    type({
      'result?': type({ 'categories_count?': 'number.integer' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
