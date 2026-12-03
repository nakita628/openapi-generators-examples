import { os } from '@orpc/server'
import { type } from 'arktype'

export const getGetNextDeparturesByCRSCRS = os
  .route({
    method: 'GET',
    path: '/getNextDeparturesByCRS/{CRS}',
    tags: ['Fastest and Next Departures'],
    summary:
      'getNextDeparturesByCRS is used to get the next service running between two stations. Multiple destinations can be specified. This will typically return a single train service, but will also return a replacement bus or ferry service if in place. This will return the next departures for each of the filterList stations specified. It may not return the fastest next service. To get the fastest next service use the getFastestDeparturesByCRS endpoint.',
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
