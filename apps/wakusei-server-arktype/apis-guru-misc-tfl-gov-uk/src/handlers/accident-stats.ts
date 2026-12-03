import { os } from '@orpc/server'
import { type } from 'arktype'
import { TflApiPresentationEntitiesAccidentStatsAccidentDetailSchema } from '../components'

export const getAccidentStatsYear = os
  .route({
    method: 'GET',
    path: '/AccidentStats/{year}',
    tags: ['AccidentStats'],
    summary: 'Gets all accident details for accidents occuring in the specified year',
  })
  .input(
    type({
      year: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(type(TflApiPresentationEntitiesAccidentStatsAccidentDetailSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
