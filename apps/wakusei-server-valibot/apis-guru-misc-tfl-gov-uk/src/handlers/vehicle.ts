import { os } from '@orpc/server'
import * as v from 'valibot'
import { TflApiPresentationEntitiesPredictionSchema } from '../components'

export const getVehicleIdsArrivals = os
  .route({
    method: 'GET',
    path: '/Vehicle/{ids}/Arrivals',
    tags: ['Vehicle'],
    summary: "Gets the predictions for a given list of vehicle Id's.",
  })
  .input(
    v.object({
      ids: v.pipe(
        v.unknown(),
        v.transform((input) => {
          if (typeof input !== 'string') return input
          const text = input
          return text === '' ? [] : text.split(',')
        }),
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  )
  .output(v.array(TflApiPresentationEntitiesPredictionSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
