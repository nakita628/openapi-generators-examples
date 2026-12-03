import { oc } from '@orpc/contract'
import { type } from 'arktype'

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
      type({
        cityCodes: type('string'),
        'travelerCountryCode?': type('string').narrow(
          (data, ctx) => [...data].length === 2 || ctx.mustBe('exactly 2 characters'),
        ),
        'destinationCountryCodes?': type('string'),
      }),
    ),
}
