import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionModifySnapshotScheduleRouter = t.router({
  getActionModifySnapshotSchedule: t.procedure
    .input(
      z.object({
        ScheduleIdentifier: z.string().max(2147483647),
        ScheduleDefinitions: z.array(z.intersection(StringSchema, z.any())),
        Action: z.literal('ModifySnapshotSchedule'),
        Version: z.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifySnapshotSchedule: t.procedure
    .input(
      z.object({ Action: z.literal('ModifySnapshotSchedule'), Version: z.literal('2012-12-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
