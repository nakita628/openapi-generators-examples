import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionModifyClusterMaintenanceRouter = t.router({
  getActionModifyClusterMaintenance: t.procedure
    .input(
      z.object({
        ClusterIdentifier: z.string().max(2147483647),
        DeferMaintenance: z.boolean().exactOptional(),
        DeferMaintenanceIdentifier: z.string().max(2147483647).exactOptional(),
        DeferMaintenanceStartTime: z.iso.datetime({ offset: true }).exactOptional(),
        DeferMaintenanceEndTime: z.iso.datetime({ offset: true }).exactOptional(),
        DeferMaintenanceDuration: z.int().exactOptional(),
        Action: z.literal('ModifyClusterMaintenance'),
        Version: z.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyClusterMaintenance: t.procedure
    .input(
      z.object({ Action: z.literal('ModifyClusterMaintenance'), Version: z.literal('2012-12-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
