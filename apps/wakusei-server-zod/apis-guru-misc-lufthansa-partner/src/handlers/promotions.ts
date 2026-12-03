import { os } from '@orpc/server'
import * as z from 'zod'

export const getPromotionsPriceoffersFlightsOndOriginDestination = os
  .route({
    method: 'GET',
    path: '/promotions/priceoffers/flights/ond/{origin}/{destination}',
    tags: ['Promotions'],
    summary: 'Price Offers',
    description: 'Retrieve a best price offer given an origin and destination.',
  })
  .input(
    z.object({
      origin: z.string(),
      destination: z.string(),
      departureDate: z.string(),
      returnDate: z.string(),
      service: z.string().default('amadeusBestPrice').exactOptional(),
    }),
  )
  .output(z.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
