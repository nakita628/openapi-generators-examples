import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ listingID: v.string(), imageID: v.string(), api_key: v.optional(v.string()) }))
  .output(CacheImageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
