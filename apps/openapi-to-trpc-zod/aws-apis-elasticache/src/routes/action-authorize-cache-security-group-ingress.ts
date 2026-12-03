import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionAuthorizeCacheSecurityGroupIngressRouter = t.router({
  getActionAuthorizeCacheSecurityGroupIngress: t.procedure
    .input(
      z.object({
        CacheSecurityGroupName: z.string(),
        EC2SecurityGroupName: z.string(),
        EC2SecurityGroupOwnerId: z.string(),
        Action: z.literal('AuthorizeCacheSecurityGroupIngress'),
        Version: z.literal('2015-02-02'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAuthorizeCacheSecurityGroupIngress: t.procedure
    .input(
      z.object({
        Action: z.literal('AuthorizeCacheSecurityGroupIngress'),
        Version: z.literal('2015-02-02'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
