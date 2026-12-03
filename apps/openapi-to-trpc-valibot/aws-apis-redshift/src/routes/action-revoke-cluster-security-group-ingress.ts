import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionRevokeClusterSecurityGroupIngressRouter = t.router({
  getActionRevokeClusterSecurityGroupIngress: t.procedure
    .input(
      v.object({
        ClusterSecurityGroupName: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        CIDRIP: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        EC2SecurityGroupName: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        EC2SecurityGroupOwnerId: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        Action: v.literal('RevokeClusterSecurityGroupIngress'),
        Version: v.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRevokeClusterSecurityGroupIngress: t.procedure
    .input(
      v.object({
        Action: v.literal('RevokeClusterSecurityGroupIngress'),
        Version: v.literal('2012-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
