import { os } from '@orpc/server'
import { type } from 'arktype'

export const getOffersLoungesLocation = os
  .route({
    method: 'GET',
    path: '/offers/lounges/{location}',
    tags: ['Offers'],
    summary: 'Lounges',
    description: 'Lounge information',
  })
  .input(
    type({
      location: type('string'),
      'cabinClass?': type('string'),
      'tierCode?': type('string'),
      'lang?': type('string'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOffersSeatmapsFlightNumberOriginDestinationDateCabinClass = os
  .route({
    method: 'GET',
    path: '/offers/seatmaps/{flightNumber}/{origin}/{destination}/{date}/{cabinClass}',
    tags: ['Offers'],
    summary: 'Seat Maps',
    description: 'Cabin layout and seat characteristics.',
  })
  .input(
    type({
      flightNumber: type('string'),
      origin: type('string'),
      destination: type('string'),
      date: type('string'),
      cabinClass: type('string'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
