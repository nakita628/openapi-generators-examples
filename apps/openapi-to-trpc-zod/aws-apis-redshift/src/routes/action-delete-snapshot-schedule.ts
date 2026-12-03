import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteSnapshotScheduleRouter = t.router({
  getActionDeleteSnapshotSchedule: t.procedure
    .input(
      z.object({
        ScheduleIdentifier: z.string().max(2147483647),
        Action: z.literal('DeleteSnapshotSchedule'),
        Version: z.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteSnapshotSchedule: t.procedure
    .input(
      z.object({ Action: z.literal('DeleteSnapshotSchedule'), Version: z.literal('2012-12-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
