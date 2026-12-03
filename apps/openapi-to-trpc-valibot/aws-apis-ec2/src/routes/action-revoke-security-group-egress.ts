import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { IpPermissionSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const ActionRevokeSecurityGroupEgressRouter = t.router({
  getActionRevokeSecurityGroupEgress: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        GroupId: v.string(),
        IpPermissions: v.optional(v.array(v.intersect([IpPermissionSchema, v.any()]))),
        SecurityGroupRuleId: v.optional(v.array(v.intersect([StringSchema, v.any()]))),
        CidrIp: v.optional(v.string()),
        FromPort: v.optional(v.pipe(v.number(), v.integer())),
        IpProtocol: v.optional(v.string()),
        ToPort: v.optional(v.pipe(v.number(), v.integer())),
        SourceSecurityGroupName: v.optional(v.string()),
        SourceSecurityGroupOwnerId: v.optional(v.string()),
        Action: v.literal('RevokeSecurityGroupEgress'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRevokeSecurityGroupEgress: t.procedure
    .input(
      v.object({
        Action: v.literal('RevokeSecurityGroupEgress'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
