import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const maintenanceRouter = t.router({
  deleteMaintenanceSubscribersType: t.procedure
    .input(v.object({ type: v.string() }))
    .output(
      v.partial(
        v.object({ data: v.partial(v.object({ count: v.pipe(v.number(), v.integer()) })) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMaintenanceAnalyticsType: t.procedure
    .input(v.object({ type: v.string() }))
    .output(v.partial(v.object({ data: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMaintenanceSubscriptionsUnconfirmed: t.procedure
    .output(
      v.partial(
        v.object({ data: v.partial(v.object({ count: v.pipe(v.number(), v.integer()) })) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
