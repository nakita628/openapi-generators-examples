import { os } from '@orpc/server'
import * as z from 'zod'

export const getGetArrivalsAndDeparturesByCRSCRS = os
  .route({
    method: 'GET',
    path: '/getArrivalsAndDeparturesByCRS/{CRS}',
    tags: ['Departures & Arrivals'],
    summary:
      'getArrivalsAndDeparturesByCRS is used to get a list of services arriving to and departing from a UK train station by the CRS (Computer Reservation System) code. This will typically return a list of train services, but will also return any replacement bus or ferry services that are in place.',
    successDescription: '**OK**: The API Request was successful and returned data.',
  })
  .input(
    z.object({
      CRS: z.string().length(3),
      apiKey: z.string(),
      numServices: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(10)
        .exactOptional(),
      timeOffset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(-239).max(119),
        )
        .default(0)
        .exactOptional(),
      timeWindow: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .default(120)
        .exactOptional(),
      serviceDetails: z.stringbool().default(true).exactOptional(),
      filterStation: z.string().exactOptional(),
      filterType: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
