import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionRevokeCacheSecurityGroupIngressRouter = t.router({
  getActionRevokeCacheSecurityGroupIngress: t.procedure
    .input(
      v.object({
        CacheSecurityGroupName: v.string(),
        EC2SecurityGroupName: v.string(),
        EC2SecurityGroupOwnerId: v.string(),
        Action: v.literal('RevokeCacheSecurityGroupIngress'),
        Version: v.literal('2015-02-02'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRevokeCacheSecurityGroupIngress: t.procedure
    .input(
      v.object({
        Action: v.literal('RevokeCacheSecurityGroupIngress'),
        Version: v.literal('2015-02-02'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
