import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionAuthorizeDBSecurityGroupIngressRouter = t.router({
  getActionAuthorizeDBSecurityGroupIngress: t.procedure
    .input(
      z.object({
        DBSecurityGroupName: z.string(),
        CIDRIP: z.string().exactOptional(),
        EC2SecurityGroupName: z.string().exactOptional(),
        EC2SecurityGroupId: z.string().exactOptional(),
        EC2SecurityGroupOwnerId: z.string().exactOptional(),
        Action: z.literal('AuthorizeDBSecurityGroupIngress'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAuthorizeDBSecurityGroupIngress: t.procedure
    .input(
      z.object({
        Action: z.literal('AuthorizeDBSecurityGroupIngress'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
