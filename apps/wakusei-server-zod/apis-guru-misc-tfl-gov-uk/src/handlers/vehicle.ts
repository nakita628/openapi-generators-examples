import { os } from '@orpc/server'
import * as z from 'zod'
import { TflApiPresentationEntitiesPredictionSchema } from '../components'

export const getVehicleIdsArrivals = os
  .route({
    method: 'GET',
    path: '/Vehicle/{ids}/Arrivals',
    tags: ['Vehicle'],
    summary: "Gets the predictions for a given list of vehicle Id's.",
  })
  .input(
    z.object({
      ids: z.preprocess(
        (val) => {
          if (typeof val !== 'string') return val
          const text = val
          return text === '' ? [] : text.split(',')
        },
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      ),
    }),
  )
  .output(z.array(TflApiPresentationEntitiesPredictionSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
