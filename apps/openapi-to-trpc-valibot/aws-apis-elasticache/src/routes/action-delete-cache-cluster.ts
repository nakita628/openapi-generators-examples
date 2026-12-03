import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteCacheClusterRouter = t.router({
  getActionDeleteCacheCluster: t.procedure
    .input(
      v.object({
        CacheClusterId: v.string(),
        FinalSnapshotIdentifier: v.optional(v.string()),
        Action: v.literal('DeleteCacheCluster'),
        Version: v.literal('2015-02-02'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteCacheCluster: t.procedure
    .input(v.object({ Action: v.literal('DeleteCacheCluster'), Version: v.literal('2015-02-02') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
