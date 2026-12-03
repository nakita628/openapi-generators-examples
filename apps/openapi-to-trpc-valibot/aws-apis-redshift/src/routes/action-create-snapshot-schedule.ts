import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { StringSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateSnapshotScheduleRouter = t.router({
  getActionCreateSnapshotSchedule: t.procedure
    .input(
      v.object({
        ScheduleDefinitions: v.optional(v.array(v.intersect([StringSchema, v.any()]))),
        ScheduleIdentifier: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        ScheduleDescription: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        Tags: v.optional(v.array(v.intersect([TagSchema, v.any()]))),
        DryRun: v.optional(v.boolean()),
        NextInvocations: v.optional(v.pipe(v.number(), v.integer())),
        Action: v.literal('CreateSnapshotSchedule'),
        Version: v.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateSnapshotSchedule: t.procedure
    .input(
      v.object({ Action: v.literal('CreateSnapshotSchedule'), Version: v.literal('2012-12-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
