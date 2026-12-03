import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DateFilterSchema } from '../components'

const t = initTRPC.create()

export const qrCodeAnalyticsRouter = t.router({
  getQrCodeAnalytics: t.procedure
    .input(
      v.object({
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 10),
          v.metadata({ examples: [10] }),
        ),
        offset: v.optional(v.pipe(v.number(), v.integer()), 0),
        include: v.optional(v.array(v.string())),
        date_created: v.optional(DateFilterSchema),
        scanned: v.optional(v.boolean()),
        resource_ids: v.optional(v.pipe(v.array(v.any()), v.maxLength(100)), []),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
