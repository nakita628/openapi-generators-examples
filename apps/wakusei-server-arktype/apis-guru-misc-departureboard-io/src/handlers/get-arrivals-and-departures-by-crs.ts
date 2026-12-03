import { os } from '@orpc/server'
import { type } from 'arktype'

export const getGetArrivalsAndDeparturesByCRSCRS = os
  .route({
    method: 'GET',
    path: '/getArrivalsAndDeparturesByCRS/{CRS}',
    tags: ['Departures & Arrivals'],
    summary:
      'getArrivalsAndDeparturesByCRS is used to get a list of services arriving to and departing from a UK train station by the CRS (Computer Reservation System) code. This will typically return a list of train services, but will also return any replacement bus or ferry services that are in place.',
    successDescription: '**OK**: The API Request was successful and returned data.',
  })
  .input(
    type({
      CRS: type('string').narrow(
        (data, ctx) => [...data].length === 3 || ctx.mustBe('exactly 3 characters'),
      ),
      apiKey: type('string'),
      'numServices?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
      'filterStation?': type('string'),
      'filterType?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
