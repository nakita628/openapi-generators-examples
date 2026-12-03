import { os } from '@orpc/server'
import { type } from 'arktype'

export const getAnalyticsItineraryPriceMetrics = os
  .route({
    method: 'GET',
    path: '/analytics/itinerary-price-metrics',
    tags: ['price-metrics'],
    summary: 'GET itinerary price metric',
    successDescription: 'Successful reply',
  })
  .input(
    type({
      originIataCode: type('string')
        .and(/[a-zA-Z]{3}/)
        .narrow((data, ctx) => [...data].length === 3 || ctx.mustBe('exactly 3 characters')),
      destinationIataCode: type('string')
        .and(/[a-zA-Z]{3}/)
        .narrow((data, ctx) => [...data].length === 3 || ctx.mustBe('exactly 3 characters')),
      departureDate: type('string'),
      'currencyCode?': type('string')
        .and(/[a-zA-Z]{3}/)
        .narrow((data, ctx) => [...data].length === 3 || ctx.mustBe('exactly 3 characters')),
      'oneWay?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
