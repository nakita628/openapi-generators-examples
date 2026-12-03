import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const maintenanceRouter = t.router({
  deleteMaintenanceSubscribersType: t.procedure
    .input(z.object({ type: z.string() }))
    .output(z.object({ data: z.object({ count: z.int().exactOptional() }).exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMaintenanceAnalyticsType: t.procedure
    .input(z.object({ type: z.string() }))
    .output(z.object({ data: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMaintenanceSubscriptionsUnconfirmed: t.procedure
    .output(z.object({ data: z.object({ count: z.int().exactOptional() }).exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
