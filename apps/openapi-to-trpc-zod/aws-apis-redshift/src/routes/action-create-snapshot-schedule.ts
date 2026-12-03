import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { StringSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateSnapshotScheduleRouter = t.router({
  getActionCreateSnapshotSchedule: t.procedure
    .input(
      z.object({
        ScheduleDefinitions: z.array(z.intersection(StringSchema, z.any())).exactOptional(),
        ScheduleIdentifier: z.string().max(2147483647).exactOptional(),
        ScheduleDescription: z.string().max(2147483647).exactOptional(),
        Tags: z.array(z.intersection(TagSchema, z.any())).exactOptional(),
        DryRun: z.boolean().exactOptional(),
        NextInvocations: z.int().exactOptional(),
        Action: z.literal('CreateSnapshotSchedule'),
        Version: z.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateSnapshotSchedule: t.procedure
    .input(
      z.object({ Action: z.literal('CreateSnapshotSchedule'), Version: z.literal('2012-12-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
