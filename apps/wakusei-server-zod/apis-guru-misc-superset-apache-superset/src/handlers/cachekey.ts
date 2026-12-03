import { os } from '@orpc/server'
import { CacheInvalidationRequestSchemaSchema } from '../components'

export const postCachekeyInvalidate = os
  .route({
    method: 'POST',
    path: '/cachekey/invalidate',
    tags: ['CacheRestApi'],
    description:
      'Takes a list of datasources, finds the associated cache records and invalidates them and removes the database records',
    successStatus: 201,
    successDescription: 'cache was successfully invalidated',
  })
  .input(CacheInvalidationRequestSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
