import { os } from '@orpc/server'
import * as z from 'zod'

export const getGetFastestDeparturesByCRSCRS = os
  .route({
    method: 'GET',
    path: '/getFastestDeparturesByCRS/{CRS}',
    tags: ['Fastest and Next Departures'],
    summary:
      'getFastestDeparturesByCRS is used to get the fastest next service running between two stations. Multiple destinations can be specified. This will typically return a single train service, but will also return a replacement bus or ferry service if in place.',
    successDescription: '**OK**: The API Request was successful and returned data.',
  })
  .input(
    z.object({
      CRS: z.string().length(3),
      apiKey: z.string(),
      filterList: z.string(),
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
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
