import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ApiCoreDtoClickStreamHitListPageSchema } from '../components'

const t = initTRPC.create()

export const hitsRouter = t.router({
  getHits: t.procedure
    .input(
      v.object({
        timeframe: v.picklist([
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
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        offset: v.optional(v.string()),
        fromDay: v.optional(v.string()),
        toDay: v.optional(v.string()),
        filter: v.optional(v.picklist(['spiders', 'uniques', 'nonuniques', 'conversions'])),
      }),
    )
    .output(ApiCoreDtoClickStreamHitListPageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
