import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteCacheParameterGroupRouter = t.router({
  getActionDeleteCacheParameterGroup: t.procedure
    .input(
      v.object({
        CacheParameterGroupName: v.string(),
        Action: v.literal('DeleteCacheParameterGroup'),
        Version: v.literal('2015-02-02'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteCacheParameterGroup: t.procedure
    .input(
      v.object({
        Action: v.literal('DeleteCacheParameterGroup'),
        Version: v.literal('2015-02-02'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
