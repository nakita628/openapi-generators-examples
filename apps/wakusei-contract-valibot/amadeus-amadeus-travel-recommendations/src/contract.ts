import { oc } from '@orpc/contract'
import * as v from 'valibot'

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
      v.object({
        cityCodes: v.string(),
        travelerCountryCode: v.optional(v.optional(v.pipe(v.string(), v.codePoints(2)), 'FR')),
        destinationCountryCodes: v.optional(v.string()),
      }),
    ),
}
