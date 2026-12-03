import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionRebootCacheClusterRouter = t.router({
  getActionRebootCacheCluster: t.procedure
    .input(
      v.object({
        CacheClusterId: v.string(),
        CacheNodeIdsToReboot: v.array(v.intersect([StringSchema, v.any()])),
        Action: v.literal('RebootCacheCluster'),
        Version: v.literal('2015-02-02'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRebootCacheCluster: t.procedure
    .input(v.object({ Action: v.literal('RebootCacheCluster'), Version: v.literal('2015-02-02') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
