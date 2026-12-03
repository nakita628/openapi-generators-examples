import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionModifySnapshotScheduleRouter = t.router({
  getActionModifySnapshotSchedule: t.procedure
    .input(
      v.object({
        ScheduleIdentifier: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        ScheduleDefinitions: v.array(v.intersect([StringSchema, v.any()])),
        Action: v.literal('ModifySnapshotSchedule'),
        Version: v.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifySnapshotSchedule: t.procedure
    .input(
      v.object({ Action: v.literal('ModifySnapshotSchedule'), Version: v.literal('2012-12-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
