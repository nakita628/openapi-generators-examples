import { os } from '@orpc/server'
import { type } from 'arktype'

export const getGetFastestDeparturesByCRSCRS = os
  .route({
    method: 'GET',
    path: '/getFastestDeparturesByCRS/{CRS}',
    tags: ['Fastest and Next Departures'],
    summary:
      'getFastestDeparturesByCRS is used to get the fastest next service running between two stations. Multiple destinations can be specified. This will typically return a single train service, but will also return a replacement bus or ferry service if in place.',
    successDescription: '**OK**: The API Request was successful and returned data.',
  })
  .input(
    type({
      CRS: type('string').narrow(
        (data, ctx) => [...data].length === 3 || ctx.mustBe('exactly 3 characters'),
      ),
      apiKey: type('string'),
      filterList: type('string'),
      'timeOffset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -239 & number.integer <= 119'),
      'timeWindow?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'serviceDetails?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
