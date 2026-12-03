import { os } from '@orpc/server'
import { type } from 'arktype'

export const getPromotionsPriceoffersFlightsOndOriginDestination = os
  .route({
    method: 'GET',
    path: '/promotions/priceoffers/flights/ond/{origin}/{destination}',
    tags: ['Promotions'],
    summary: 'Price Offers',
    description: 'Retrieve a best price offer given an origin and destination.',
  })
  .input(
    type({
      origin: type('string'),
      destination: type('string'),
      departureDate: type('string'),
      returnDate: type('string'),
      'service?': type('string'),
    }),
  )
  .output(type('string'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
