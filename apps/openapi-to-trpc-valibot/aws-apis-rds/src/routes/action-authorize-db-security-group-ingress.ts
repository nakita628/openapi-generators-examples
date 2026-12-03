import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionAuthorizeDBSecurityGroupIngressRouter = t.router({
  getActionAuthorizeDBSecurityGroupIngress: t.procedure
    .input(
      v.object({
        DBSecurityGroupName: v.string(),
        CIDRIP: v.optional(v.string()),
        EC2SecurityGroupName: v.optional(v.string()),
        EC2SecurityGroupId: v.optional(v.string()),
        EC2SecurityGroupOwnerId: v.optional(v.string()),
        Action: v.literal('AuthorizeDBSecurityGroupIngress'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAuthorizeDBSecurityGroupIngress: t.procedure
    .input(
      v.object({
        Action: v.literal('AuthorizeDBSecurityGroupIngress'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
