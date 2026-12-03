import { os } from '@orpc/server'
import { type } from 'arktype'

export const getThumbnailsSatelliteArea = os
  .route({
    method: 'GET',
    path: '/thumbnails/satellite/{area}',
    description:
      'Returns a thumbnail image for a satellite region. Image services in API are deprecated.',
    deprecated: true,
    successDescription: 'An image file',
  })
  .input(type({ area: type("'a' | 'e' | 'g' | 'h' | 'p' | 's' | 'w'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
