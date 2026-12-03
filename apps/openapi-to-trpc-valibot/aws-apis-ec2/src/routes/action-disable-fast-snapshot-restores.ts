import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SnapshotIdSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const ActionDisableFastSnapshotRestoresRouter = t.router({
  getActionDisableFastSnapshotRestores: t.procedure
    .input(
      v.object({
        AvailabilityZone: v.array(v.intersect([StringSchema, v.any()])),
        SourceSnapshotId: v.array(v.intersect([SnapshotIdSchema, v.any()])),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('DisableFastSnapshotRestores'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDisableFastSnapshotRestores: t.procedure
    .input(
      v.object({
        Action: v.literal('DisableFastSnapshotRestores'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
