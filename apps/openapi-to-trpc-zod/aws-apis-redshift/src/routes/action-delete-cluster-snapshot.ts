import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteClusterSnapshotRouter = t.router({
  getActionDeleteClusterSnapshot: t.procedure
    .input(
      z.object({
        SnapshotIdentifier: z.string().max(2147483647),
        SnapshotClusterIdentifier: z.string().max(2147483647).exactOptional(),
        Action: z.literal('DeleteClusterSnapshot'),
        Version: z.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteClusterSnapshot: t.procedure
    .input(
      z.object({ Action: z.literal('DeleteClusterSnapshot'), Version: z.literal('2012-12-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
