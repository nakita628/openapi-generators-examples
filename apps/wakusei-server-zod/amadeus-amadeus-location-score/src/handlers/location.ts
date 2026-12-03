import { os } from '@orpc/server'
import * as z from 'zod'

export const getLocationAnalyticsCategoryRatedAreas = os
  .route({
    method: 'GET',
    path: '/location/analytics/category-rated-areas',
    tags: ['category-rated-areas'],
    summary: 'GET category rated areas',
    successDescription: 'Successful Reply',
  })
  .input(
    z.object({
      latitude: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
      longitude: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
