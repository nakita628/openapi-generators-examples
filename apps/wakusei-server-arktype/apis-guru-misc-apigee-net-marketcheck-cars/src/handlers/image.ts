import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ listingID: type('string'), imageID: type('string'), 'api_key?': type('string') }))
  .output(CacheImageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
