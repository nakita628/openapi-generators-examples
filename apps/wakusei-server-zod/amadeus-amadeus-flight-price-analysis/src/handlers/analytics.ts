import { os } from '@orpc/server'
import * as z from 'zod'

export const getAnalyticsItineraryPriceMetrics = os
  .route({
    method: 'GET',
    path: '/analytics/itinerary-price-metrics',
    tags: ['price-metrics'],
    summary: 'GET itinerary price metric',
    successDescription: 'Successful reply',
  })
  .input(
    z.object({
      originIataCode: z
        .string()
        .regex(/[a-zA-Z]{3}/)
        .length(3),
      destinationIataCode: z
        .string()
        .regex(/[a-zA-Z]{3}/)
        .length(3),
      departureDate: z.string(),
      currencyCode: z
        .string()
        .regex(/[a-zA-Z]{3}/)
        .length(3)
        .default('EUR')
        .exactOptional(),
      oneWay: z.stringbool().default(false).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
