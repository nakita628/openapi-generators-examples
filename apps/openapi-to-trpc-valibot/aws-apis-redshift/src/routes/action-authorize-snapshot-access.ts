import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionAuthorizeSnapshotAccessRouter = t.router({
  getActionAuthorizeSnapshotAccess: t.procedure
    .input(
      v.object({
        SnapshotIdentifier: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        SnapshotArn: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        SnapshotClusterIdentifier: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        AccountWithRestoreAccess: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        Action: v.literal('AuthorizeSnapshotAccess'),
        Version: v.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAuthorizeSnapshotAccess: t.procedure
    .input(
      v.object({ Action: v.literal('AuthorizeSnapshotAccess'), Version: v.literal('2012-12-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
