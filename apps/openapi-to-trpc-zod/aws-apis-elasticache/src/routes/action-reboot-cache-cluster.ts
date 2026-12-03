import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionRebootCacheClusterRouter = t.router({
  getActionRebootCacheCluster: t.procedure
    .input(
      z.object({
        CacheClusterId: z.string(),
        CacheNodeIdsToReboot: z.array(z.intersection(StringSchema, z.any())),
        Action: z.literal('RebootCacheCluster'),
        Version: z.literal('2015-02-02'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRebootCacheCluster: t.procedure
    .input(z.object({ Action: z.literal('RebootCacheCluster'), Version: z.literal('2015-02-02') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
