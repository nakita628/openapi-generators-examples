import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionEnableSnapshotCopyRouter = t.router({
  getActionEnableSnapshotCopy: t.procedure
    .input(
      v.object({
        ClusterIdentifier: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        DestinationRegion: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        RetentionPeriod: v.optional(v.pipe(v.number(), v.integer())),
        SnapshotCopyGrantName: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        ManualSnapshotRetentionPeriod: v.optional(v.pipe(v.number(), v.integer())),
        Action: v.literal('EnableSnapshotCopy'),
        Version: v.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionEnableSnapshotCopy: t.procedure
    .input(v.object({ Action: v.literal('EnableSnapshotCopy'), Version: v.literal('2012-12-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
