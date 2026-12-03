import { os } from '@orpc/server'
import { type } from 'arktype'

export const getShoppingFlightOffers = os
  .route({
    method: 'GET',
    path: '/shopping/flight-offers',
    tags: ['Shopping'],
    summary: 'Return list of Flight Offers based on searching criteria.',
    successDescription: 'Successful Operation',
  })
  .input(
    type({
      originLocationCode: type('string').and(/[A-Z]{3}/),
      destinationLocationCode: type('string').and(/[A-Z]{3}/),
      departureDate: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'returnDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      adults: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 9'),
      'children?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 9'),
      'infants?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 9'),
      'travelClass?': type("'ECONOMY' | 'PREMIUM_ECONOMY' | 'BUSINESS' | 'FIRST'"),
      'includedAirlineCodes?': type('string').and(/[0-9A-Z]{2}/),
      'excludedAirlineCodes?': type('string').and(/[0-9A-Z]{2}/),
      'nonStop?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'currencyCode?': type('string').and(/[A-Z]{3}/),
      'maxPrice?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'max?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postShoppingFlightOffers = os
  .route({
    method: 'POST',
    path: '/shopping/flight-offers',
    tags: ['Shopping'],
    summary: 'Return list of Flight Offers based on posted searching criteria.',
    successDescription: 'Successful Operation',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
