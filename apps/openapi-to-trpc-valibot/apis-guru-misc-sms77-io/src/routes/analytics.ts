import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const analyticsRouter = t.router({
  getAnalytics: t.procedure
    .input(
      v.partial(
        v.object({
          start: v.string(),
          end: v.string(),
          label: v.string(),
          subaccounts: v.string(),
          group_by: v.picklist(['date', 'label', 'subaccount', 'country']),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          date: v.string(),
          direct: v.pipe(v.number(), v.integer()),
          economy: v.pipe(v.number(), v.integer()),
          hlr: v.pipe(v.number(), v.integer()),
          inbound: v.pipe(v.number(), v.integer()),
          mnp: v.pipe(v.number(), v.integer()),
          usage_eur: v.pipe(
            v.number(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
          voice: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
