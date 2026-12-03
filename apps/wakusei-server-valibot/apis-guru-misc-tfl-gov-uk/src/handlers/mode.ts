import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  TflApiPresentationEntitiesActiveServiceTypeSchema,
  TflApiPresentationEntitiesPredictionSchema,
} from '../components'

export const getModeActiveServiceTypes = os
  .route({
    method: 'GET',
    path: '/Mode/ActiveServiceTypes',
    tags: ['Mode'],
    summary:
      'Returns the service type active for a mode.\r\n            Currently only supports tube',
  })
  .output(v.array(TflApiPresentationEntitiesActiveServiceTypeSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getModeModeArrivals = os
  .route({
    method: 'GET',
    path: '/Mode/{mode}/Arrivals',
    tags: ['Mode'],
    summary: 'Gets the next arrival predictions for all stops of a given mode',
  })
  .input(
    v.object({
      mode: v.string(),
      count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(v.array(TflApiPresentationEntitiesPredictionSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
