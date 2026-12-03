import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionAuthorizeClusterSecurityGroupIngressRouter = t.router({
  getActionAuthorizeClusterSecurityGroupIngress: t.procedure
    .input(
      z.object({
        ClusterSecurityGroupName: z.string().max(2147483647),
        CIDRIP: z.string().max(2147483647).exactOptional(),
        EC2SecurityGroupName: z.string().max(2147483647).exactOptional(),
        EC2SecurityGroupOwnerId: z.string().max(2147483647).exactOptional(),
        Action: z.literal('AuthorizeClusterSecurityGroupIngress'),
        Version: z.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAuthorizeClusterSecurityGroupIngress: t.procedure
    .input(
      z.object({
        Action: z.literal('AuthorizeClusterSecurityGroupIngress'),
        Version: z.literal('2012-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
