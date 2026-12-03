import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionModifyClusterDbRevisionRouter = t.router({
  getActionModifyClusterDbRevision: t.procedure
    .input(
      v.object({
        ClusterIdentifier: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        RevisionTarget: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        Action: v.literal('ModifyClusterDbRevision'),
        Version: v.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyClusterDbRevision: t.procedure
    .input(
      v.object({ Action: v.literal('ModifyClusterDbRevision'), Version: v.literal('2012-12-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
