import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteCacheClusterRouter = t.router({
  getActionDeleteCacheCluster: t.procedure
    .input(
      z.object({
        CacheClusterId: z.string(),
        FinalSnapshotIdentifier: z.string().exactOptional(),
        Action: z.literal('DeleteCacheCluster'),
        Version: z.literal('2015-02-02'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteCacheCluster: t.procedure
    .input(z.object({ Action: z.literal('DeleteCacheCluster'), Version: z.literal('2015-02-02') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
