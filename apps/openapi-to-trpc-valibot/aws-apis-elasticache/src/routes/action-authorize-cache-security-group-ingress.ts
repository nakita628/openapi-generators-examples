import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionAuthorizeCacheSecurityGroupIngressRouter = t.router({
  getActionAuthorizeCacheSecurityGroupIngress: t.procedure
    .input(
      v.object({
        CacheSecurityGroupName: v.string(),
        EC2SecurityGroupName: v.string(),
        EC2SecurityGroupOwnerId: v.string(),
        Action: v.literal('AuthorizeCacheSecurityGroupIngress'),
        Version: v.literal('2015-02-02'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAuthorizeCacheSecurityGroupIngress: t.procedure
    .input(
      v.object({
        Action: v.literal('AuthorizeCacheSecurityGroupIngress'),
        Version: v.literal('2015-02-02'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
