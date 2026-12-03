import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'place-lookupID': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      photoID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(PlacePhotoLookupContentListingSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
