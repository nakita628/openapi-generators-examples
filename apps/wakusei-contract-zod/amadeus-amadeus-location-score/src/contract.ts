import { oc } from '@orpc/contract'
import * as z from 'zod'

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
    ),
}
