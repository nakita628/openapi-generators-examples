import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionRevokeSnapshotAccessRouter = t.router({
  getActionRevokeSnapshotAccess: t.procedure
    .input(
      z.object({
        SnapshotIdentifier: z.string().max(2147483647).exactOptional(),
        SnapshotArn: z.string().max(2147483647).exactOptional(),
        SnapshotClusterIdentifier: z.string().max(2147483647).exactOptional(),
        AccountWithRestoreAccess: z.string().max(2147483647),
        Action: z.literal('RevokeSnapshotAccess'),
        Version: z.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRevokeSnapshotAccess: t.procedure
    .input(
      z.object({ Action: z.literal('RevokeSnapshotAccess'), Version: z.literal('2012-12-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
