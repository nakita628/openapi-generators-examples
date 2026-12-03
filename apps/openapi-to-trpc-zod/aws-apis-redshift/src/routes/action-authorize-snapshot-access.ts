import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionAuthorizeSnapshotAccessRouter = t.router({
  getActionAuthorizeSnapshotAccess: t.procedure
    .input(
      z.object({
        SnapshotIdentifier: z.string().max(2147483647).exactOptional(),
        SnapshotArn: z.string().max(2147483647).exactOptional(),
        SnapshotClusterIdentifier: z.string().max(2147483647).exactOptional(),
        AccountWithRestoreAccess: z.string().max(2147483647),
        Action: z.literal('AuthorizeSnapshotAccess'),
        Version: z.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAuthorizeSnapshotAccess: t.procedure
    .input(
      z.object({ Action: z.literal('AuthorizeSnapshotAccess'), Version: z.literal('2012-12-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
