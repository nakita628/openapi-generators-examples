import { os } from '@orpc/server'
import * as z from 'zod'

export const postCartClearCacheJson = os
  .route({
    method: 'POST',
    path: '/cart.clear_cache.json',
    tags: ['cart'],
    description: 'Clear cache on store.',
    successDescription: 'successful operation',
  })
  .input(z.object({ cache_type: z.string() }))
  .output(
    z.object({
      result: z.object({ cache_cleared: z.string().exactOptional() }).exactOptional(),
      return_code: z.int().exactOptional(),
      return_message: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
