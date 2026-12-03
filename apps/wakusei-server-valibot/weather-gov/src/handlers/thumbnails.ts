import { os } from '@orpc/server'
import * as v from 'valibot'

export const getThumbnailsSatelliteArea = os
  .route({
    method: 'GET',
    path: '/thumbnails/satellite/{area}',
    description:
      'Returns a thumbnail image for a satellite region. Image services in API are deprecated.',
    deprecated: true,
    successDescription: 'An image file',
  })
  .input(v.object({ area: v.picklist(['a', 'e', 'g', 'h', 'p', 's', 'w']) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
