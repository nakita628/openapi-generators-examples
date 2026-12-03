import { os } from '@orpc/server'
import * as z from 'zod'
import { CacheImageResponseSchema } from '../components'

export const getImageCacheCarListingIDImageID = os
  .route({
    method: 'GET',
    path: '/image/cache/car/{listingID}/{imageID}',
    tags: ['Car Cached Image'],
    summary: 'Fetch cached image',
    description: 'Fetch the cached car image',
    successDescription: 'Cached image of the car',
  })
  .input(
    z.object({ listingID: z.string(), imageID: z.string(), api_key: z.string().exactOptional() }),
  )
  .output(CacheImageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
