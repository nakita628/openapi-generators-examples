import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .output(type(TflApiPresentationEntitiesActiveServiceTypeSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getModeModeArrivals = os
  .route({
    method: 'GET',
    path: '/Mode/{mode}/Arrivals',
    tags: ['Mode'],
    summary: 'Gets the next arrival predictions for all stops of a given mode',
  })
  .input(
    type({
      mode: type('string'),
      'count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(type(TflApiPresentationEntitiesPredictionSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
