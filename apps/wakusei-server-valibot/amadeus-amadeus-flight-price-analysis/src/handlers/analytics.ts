import { os } from '@orpc/server'
import * as v from 'valibot'

export const getAnalyticsItineraryPriceMetrics = os
  .route({
    method: 'GET',
    path: '/analytics/itinerary-price-metrics',
    tags: ['price-metrics'],
    summary: 'GET itinerary price metric',
    successDescription: 'Successful reply',
  })
  .input(
    v.object({
      originIataCode: v.pipe(v.string(), v.regex(/[a-zA-Z]{3}/), v.codePoints(3)),
      destinationIataCode: v.pipe(v.string(), v.regex(/[a-zA-Z]{3}/), v.codePoints(3)),
      departureDate: v.string(),
      currencyCode: v.optional(
        v.optional(v.pipe(v.string(), v.regex(/[a-zA-Z]{3}/), v.codePoints(3)), 'EUR'),
      ),
      oneWay: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
