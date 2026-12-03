import { os } from '@orpc/server'
import * as v from 'valibot'

export const getOffersLoungesLocation = os
  .route({
    method: 'GET',
    path: '/offers/lounges/{location}',
    tags: ['Offers'],
    summary: 'Lounges',
    description: 'Lounge information',
  })
  .input(
    v.object({
      location: v.string(),
      cabinClass: v.optional(v.string()),
      tierCode: v.optional(v.string()),
      lang: v.optional(v.string()),
    }),
  )
  .output(v.object({}))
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
    v.object({
      flightNumber: v.string(),
      origin: v.string(),
      destination: v.string(),
      date: v.string(),
      cabinClass: v.string(),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
