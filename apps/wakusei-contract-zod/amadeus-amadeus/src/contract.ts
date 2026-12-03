import { oc } from '@orpc/contract'
import * as z from 'zod'

export const contract = {
  getShoppingFlightOffers: oc
    .route({
      method: 'GET',
      path: '/shopping/flight-offers',
      tags: ['Shopping'],
      summary: 'Return list of Flight Offers based on searching criteria.',
      successDescription: 'Successful Operation',
    })
    .input(
      z.object({
        originLocationCode: z.string().regex(/[A-Z]{3}/),
        destinationLocationCode: z.string().regex(/[A-Z]{3}/),
        departureDate: z.iso.date(),
        returnDate: z.iso.date().exactOptional(),
        adults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(9),
          )
          .default(1),
        children: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(9),
          )
          .exactOptional(),
        infants: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(9),
          )
          .exactOptional(),
        travelClass: z.enum(['ECONOMY', 'PREMIUM_ECONOMY', 'BUSINESS', 'FIRST']).exactOptional(),
        includedAirlineCodes: z
          .string()
          .regex(/[0-9A-Z]{2}/)
          .exactOptional(),
        excludedAirlineCodes: z
          .string()
          .regex(/[0-9A-Z]{2}/)
          .exactOptional(),
        nonStop: z.stringbool().default(false).exactOptional(),
        currencyCode: z
          .string()
          .regex(/[A-Z]{3}/)
          .exactOptional(),
        maxPrice: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(250)
          .exactOptional(),
      }),
    ),
  postShoppingFlightOffers: oc.route({
    method: 'POST',
    path: '/shopping/flight-offers',
    tags: ['Shopping'],
    summary: 'Return list of Flight Offers based on posted searching criteria.',
    successDescription: 'Successful Operation',
  }),
}
