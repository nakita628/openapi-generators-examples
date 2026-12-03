import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionModifyClusterDbRevisionRouter = t.router({
  getActionModifyClusterDbRevision: t.procedure
    .input(
      z.object({
        ClusterIdentifier: z.string().max(2147483647),
        RevisionTarget: z.string().max(2147483647),
        Action: z.literal('ModifyClusterDbRevision'),
        Version: z.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyClusterDbRevision: t.procedure
    .input(
      z.object({ Action: z.literal('ModifyClusterDbRevision'), Version: z.literal('2012-12-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
