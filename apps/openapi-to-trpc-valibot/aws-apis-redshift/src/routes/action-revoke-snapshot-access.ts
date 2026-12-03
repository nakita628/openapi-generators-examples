import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionRevokeSnapshotAccessRouter = t.router({
  getActionRevokeSnapshotAccess: t.procedure
    .input(
      v.object({
        SnapshotIdentifier: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        SnapshotArn: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        SnapshotClusterIdentifier: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        AccountWithRestoreAccess: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        Action: v.literal('RevokeSnapshotAccess'),
        Version: v.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRevokeSnapshotAccess: t.procedure
    .input(
      v.object({ Action: v.literal('RevokeSnapshotAccess'), Version: v.literal('2012-12-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
