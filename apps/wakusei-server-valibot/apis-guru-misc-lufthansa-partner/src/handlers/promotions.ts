import { os } from '@orpc/server'
import * as v from 'valibot'

export const getPromotionsPriceoffersFlightsOndOriginDestination = os
  .route({
    method: 'GET',
    path: '/promotions/priceoffers/flights/ond/{origin}/{destination}',
    tags: ['Promotions'],
    summary: 'Price Offers',
    description: 'Retrieve a best price offer given an origin and destination.',
  })
  .input(
    v.object({
      origin: v.string(),
      destination: v.string(),
      departureDate: v.string(),
      returnDate: v.string(),
      service: v.optional(v.optional(v.string(), 'amadeusBestPrice')),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
