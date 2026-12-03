import { os } from '@orpc/server'
import * as z from 'zod'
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
  .output(z.array(TflApiPresentationEntitiesActiveServiceTypeSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getModeModeArrivals = os
  .route({
    method: 'GET',
    path: '/Mode/{mode}/Arrivals',
    tags: ['Mode'],
    summary: 'Gets the next arrival predictions for all stops of a given mode',
  })
  .input(
    z.object({
      mode: z.string(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(TflApiPresentationEntitiesPredictionSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
