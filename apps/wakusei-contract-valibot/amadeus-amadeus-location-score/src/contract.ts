import { oc } from '@orpc/contract'
import * as v from 'valibot'

export const contract = {
  getLocationAnalyticsCategoryRatedAreas: oc
    .route({
      method: 'GET',
      path: '/location/analytics/category-rated-areas',
      tags: ['category-rated-areas'],
      summary: 'GET category rated areas',
      successDescription: 'Successful Reply',
    })
    .input(
      v.object({
        latitude: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        longitude: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
}
