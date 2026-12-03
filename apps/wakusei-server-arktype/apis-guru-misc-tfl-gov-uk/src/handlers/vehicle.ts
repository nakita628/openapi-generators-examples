import { os } from '@orpc/server'
import { type } from 'arktype'
import { TflApiPresentationEntitiesPredictionSchema } from '../components'

export const getVehicleIdsArrivals = os
  .route({
    method: 'GET',
    path: '/Vehicle/{ids}/Arrivals',
    tags: ['Vehicle'],
    summary: "Gets the predictions for a given list of vehicle Id's.",
  })
  .input(
    type({
      ids: type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type(TflApiPresentationEntitiesPredictionSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
