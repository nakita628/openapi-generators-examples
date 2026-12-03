import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionModifyClusterSnapshotScheduleRouter = t.router({
  getActionModifyClusterSnapshotSchedule: t.procedure
    .input(
      z.object({
        ClusterIdentifier: z.string().max(2147483647),
        ScheduleIdentifier: z.string().max(2147483647).exactOptional(),
        DisassociateSchedule: z.boolean().exactOptional(),
        Action: z.literal('ModifyClusterSnapshotSchedule'),
        Version: z.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyClusterSnapshotSchedule: t.procedure
    .input(
      z.object({
        Action: z.literal('ModifyClusterSnapshotSchedule'),
        Version: z.literal('2012-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
