import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteSnapshotScheduleRouter = t.router({
  getActionDeleteSnapshotSchedule: t.procedure
    .input(
      v.object({
        ScheduleIdentifier: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        Action: v.literal('DeleteSnapshotSchedule'),
        Version: v.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteSnapshotSchedule: t.procedure
    .input(
      v.object({ Action: v.literal('DeleteSnapshotSchedule'), Version: v.literal('2012-12-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
