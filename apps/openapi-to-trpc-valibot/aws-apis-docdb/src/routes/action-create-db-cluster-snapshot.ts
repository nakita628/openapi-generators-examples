import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateDBClusterSnapshotRouter = t.router({
  getActionCreateDBClusterSnapshot: t.procedure
    .input(
      v.object({
        DBClusterSnapshotIdentifier: v.string(),
        DBClusterIdentifier: v.string(),
        Tags: v.optional(v.array(v.intersect([TagSchema, v.any()]))),
        Action: v.literal('CreateDBClusterSnapshot'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateDBClusterSnapshot: t.procedure
    .input(
      v.object({ Action: v.literal('CreateDBClusterSnapshot'), Version: v.literal('2014-10-31') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
