import { os } from '@orpc/server'
import * as z from 'zod'

export const getReferenceDataRecommendedLocations = os
  .route({
    method: 'GET',
    path: '/reference-data/recommended-locations',
    tags: ['recommended-locations'],
    summary: 'GET recommended destinations',
    successDescription: 'Successful reply',
  })
  .input(
    z.object({
      cityCodes: z.string(),
      travelerCountryCode: z.string().length(2).default('FR').exactOptional(),
      destinationCountryCodes: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
