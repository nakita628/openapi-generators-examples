import { os } from '@orpc/server'
import * as z from 'zod'

export const getIncidents = os
  .route({
    method: 'GET',
    path: '/incidents',
    tags: ['Timeline'],
    summary: 'Get incidents logs.',
    description:
      'By default, provide all incidents. Results are paginated. Some filters can be set via query parameters.<br><br>',
    successDescription: 'standard HTTP response',
  })
  .input(
    z.object({
      state: z.string().exactOptional(),
      id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      weboob_id: z.string().exactOptional(),
      start_date: z.string().exactOptional(),
      end_date: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
