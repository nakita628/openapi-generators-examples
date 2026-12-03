import { os } from '@orpc/server'
import * as z from 'zod'
import { MagazinesQueryOrderbySchema, MagazinesSchema, SearchQuerySortSchema } from '../components'

export const getMagazines = os
  .route({
    method: 'GET',
    path: '/magazines',
    tags: ['magazines'],
    successDescription: 'Returns magazines collection',
  })
  .input(
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      q: z.string().exactOptional(),
      order_by: MagazinesQueryOrderbySchema.exactOptional(),
      sort: SearchQuerySortSchema.exactOptional(),
      letter: z.string().exactOptional(),
    }),
  )
  .output(MagazinesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
