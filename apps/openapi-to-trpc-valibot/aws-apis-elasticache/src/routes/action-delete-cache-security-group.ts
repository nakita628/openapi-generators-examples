import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteCacheSecurityGroupRouter = t.router({
  getActionDeleteCacheSecurityGroup: t.procedure
    .input(
      v.object({
        CacheSecurityGroupName: v.string(),
        Action: v.literal('DeleteCacheSecurityGroup'),
        Version: v.literal('2015-02-02'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteCacheSecurityGroup: t.procedure
    .input(
      v.object({ Action: v.literal('DeleteCacheSecurityGroup'), Version: v.literal('2015-02-02') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
