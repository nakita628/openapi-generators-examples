import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteCacheSubnetGroupRouter = t.router({
  getActionDeleteCacheSubnetGroup: t.procedure
    .input(
      v.object({
        CacheSubnetGroupName: v.string(),
        Action: v.literal('DeleteCacheSubnetGroup'),
        Version: v.literal('2015-02-02'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteCacheSubnetGroup: t.procedure
    .input(
      v.object({ Action: v.literal('DeleteCacheSubnetGroup'), Version: v.literal('2015-02-02') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
