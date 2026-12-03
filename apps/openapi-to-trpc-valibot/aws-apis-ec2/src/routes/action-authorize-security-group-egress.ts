import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { IpPermissionSchema, TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionAuthorizeSecurityGroupEgressRouter = t.router({
  getActionAuthorizeSecurityGroupEgress: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        GroupId: v.string(),
        IpPermissions: v.optional(v.array(v.intersect([IpPermissionSchema, v.any()]))),
        TagSpecification: v.optional(v.array(v.intersect([TagSpecificationSchema, v.any()]))),
        CidrIp: v.optional(v.string()),
        FromPort: v.optional(v.pipe(v.number(), v.integer())),
        IpProtocol: v.optional(v.string()),
        ToPort: v.optional(v.pipe(v.number(), v.integer())),
        SourceSecurityGroupName: v.optional(v.string()),
        SourceSecurityGroupOwnerId: v.optional(v.string()),
        Action: v.literal('AuthorizeSecurityGroupEgress'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAuthorizeSecurityGroupEgress: t.procedure
    .input(
      v.object({
        Action: v.literal('AuthorizeSecurityGroupEgress'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
