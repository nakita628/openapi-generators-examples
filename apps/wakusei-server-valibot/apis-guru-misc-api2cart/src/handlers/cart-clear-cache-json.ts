import { os } from '@orpc/server'
import * as v from 'valibot'

export const postCartClearCacheJson = os
  .route({
    method: 'POST',
    path: '/cart.clear_cache.json',
    tags: ['cart'],
    description: 'Clear cache on store.',
    successDescription: 'successful operation',
  })
  .input(v.object({ cache_type: v.string() }))
  .output(
    v.partial(
      v.object({
        result: v.partial(v.object({ cache_cleared: v.string() })),
        return_code: v.pipe(v.number(), v.integer()),
        return_message: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
