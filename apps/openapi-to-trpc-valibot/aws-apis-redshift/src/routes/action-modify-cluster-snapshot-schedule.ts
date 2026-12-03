import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionModifyClusterSnapshotScheduleRouter = t.router({
  getActionModifyClusterSnapshotSchedule: t.procedure
    .input(
      v.object({
        ClusterIdentifier: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        ScheduleIdentifier: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        DisassociateSchedule: v.optional(v.boolean()),
        Action: v.literal('ModifyClusterSnapshotSchedule'),
        Version: v.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyClusterSnapshotSchedule: t.procedure
    .input(
      v.object({
        Action: v.literal('ModifyClusterSnapshotSchedule'),
        Version: v.literal('2012-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
