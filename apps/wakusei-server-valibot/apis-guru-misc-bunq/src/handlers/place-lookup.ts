import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      'place-lookupID': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      photoID: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.array(PlacePhotoLookupContentListingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
