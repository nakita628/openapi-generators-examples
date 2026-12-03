import { os } from '@orpc/server'
import * as z from 'zod'

export const getGetNextDeparturesByCRSCRS = os
  .route({
    method: 'GET',
    path: '/getNextDeparturesByCRS/{CRS}',
    tags: ['Fastest and Next Departures'],
    summary:
      'getNextDeparturesByCRS is used to get the next service running between two stations. Multiple destinations can be specified. This will typically return a single train service, but will also return a replacement bus or ferry service if in place. This will return the next departures for each of the filterList stations specified. It may not return the fastest next service. To get the fastest next service use the getFastestDeparturesByCRS endpoint.',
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
