import { os } from '@orpc/server'
import * as v from 'valibot'

export const getReferenceDataRecommendedLocations = os
  .route({
    method: 'GET',
    path: '/reference-data/recommended-locations',
    tags: ['recommended-locations'],
    summary: 'GET recommended destinations',
    successDescription: 'Successful reply',
  })
  .input(
    v.object({
      cityCodes: v.string(),
      travelerCountryCode: v.optional(v.optional(v.pipe(v.string(), v.codePoints(2)), 'FR')),
      destinationCountryCodes: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
