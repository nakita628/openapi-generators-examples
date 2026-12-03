import { oc } from '@orpc/contract'
import * as z from 'zod'

export const contract = {
  getReferenceDataRecommendedLocations: oc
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
    ),
}
