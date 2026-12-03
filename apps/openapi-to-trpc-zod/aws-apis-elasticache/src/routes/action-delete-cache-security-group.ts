import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteCacheSecurityGroupRouter = t.router({
  getActionDeleteCacheSecurityGroup: t.procedure
    .input(
      z.object({
        CacheSecurityGroupName: z.string(),
        Action: z.literal('DeleteCacheSecurityGroup'),
        Version: z.literal('2015-02-02'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteCacheSecurityGroup: t.procedure
    .input(
      z.object({ Action: z.literal('DeleteCacheSecurityGroup'), Version: z.literal('2015-02-02') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
