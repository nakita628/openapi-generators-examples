import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { IpPermissionSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const ActionRevokeSecurityGroupIngressRouter = t.router({
  getActionRevokeSecurityGroupIngress: t.procedure
    .input(
      v.object({
        CidrIp: v.optional(v.string()),
        FromPort: v.optional(v.pipe(v.number(), v.integer())),
        GroupId: v.optional(v.string()),
        GroupName: v.optional(v.string()),
        IpPermissions: v.optional(v.array(v.intersect([IpPermissionSchema, v.any()]))),
        IpProtocol: v.optional(v.string()),
        SourceSecurityGroupName: v.optional(v.string()),
        SourceSecurityGroupOwnerId: v.optional(v.string()),
        ToPort: v.optional(v.pipe(v.number(), v.integer())),
        DryRun: v.optional(v.boolean()),
        SecurityGroupRuleId: v.optional(v.array(v.intersect([StringSchema, v.any()]))),
        Action: v.literal('RevokeSecurityGroupIngress'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRevokeSecurityGroupIngress: t.procedure
    .input(
      v.object({
        Action: v.literal('RevokeSecurityGroupIngress'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
