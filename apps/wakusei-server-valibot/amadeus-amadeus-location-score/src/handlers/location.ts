import { os } from '@orpc/server'
import * as v from 'valibot'

export const getLocationAnalyticsCategoryRatedAreas = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
