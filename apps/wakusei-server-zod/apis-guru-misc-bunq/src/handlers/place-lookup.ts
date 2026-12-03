import { os } from '@orpc/server'
import * as z from 'zod'
import { PlacePhotoLookupContentListingSchema } from '../components'

export const getPlaceLookupPlaceLookupIDPhotoPhotoIDContent = os
  .route({
    method: 'GET',
    path: '/place-lookup/{place-lookupID}/photo/{photoID}/content',
    tags: ['content'],
    description: 'View endpoint for place opening periods.',
    successDescription: 'View endpoint for place opening periods.',
  })
  .input(
    z.object({
      'place-lookupID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      photoID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(PlacePhotoLookupContentListingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
