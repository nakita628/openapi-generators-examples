import { os } from '@orpc/server'
import * as z from 'zod'

export const getOffersLoungesLocation = os
  .route({
    method: 'GET',
    path: '/offers/lounges/{location}',
    tags: ['Offers'],
    summary: 'Lounges',
    description: 'Lounge information',
  })
  .input(
    z.object({
      location: z.string(),
      cabinClass: z.string().exactOptional(),
      tierCode: z.string().exactOptional(),
      lang: z.string().exactOptional(),
    }),
  )
  .output(z.object({}))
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
    z.object({
      flightNumber: z.string(),
      origin: z.string(),
      destination: z.string(),
      date: z.string(),
      cabinClass: z.string(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
