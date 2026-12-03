import { os } from '@orpc/server'
import { type } from 'arktype'

export const postCartClearCacheJson = os
  .route({
    method: 'POST',
    path: '/cart.clear_cache.json',
    tags: ['cart'],
    description: 'Clear cache on store.',
    successDescription: 'successful operation',
  })
  .input(type({ cache_type: type('string') }))
  .output(
    type({
      'result?': type({ 'cache_cleared?': 'string' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
