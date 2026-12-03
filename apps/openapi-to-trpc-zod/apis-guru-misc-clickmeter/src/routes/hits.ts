import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ApiCoreDtoClickStreamHitListPageSchema } from '../components'

const t = initTRPC.create()

export const hitsRouter = t.router({
  getHits: t.procedure
    .input(
      z.object({
        timeframe: z.enum([
          'yesterday',
          'last7',
          'last30',
          'lastmonth',
          'currentmonth',
          'previousmonth',
          'last90',
          'last120',
          'last180',
          'custom',
        ]),
        limit: z.int32().exactOptional(),
        offset: z.string().exactOptional(),
        fromDay: z.string().exactOptional(),
        toDay: z.string().exactOptional(),
        filter: z.enum(['spiders', 'uniques', 'nonuniques', 'conversions']).exactOptional(),
      }),
    )
    .output(ApiCoreDtoClickStreamHitListPageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
