import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { IpPermissionSchema, SecurityGroupRuleDescriptionSchema } from '../components'

const t = initTRPC.create()

export const ActionUpdateSecurityGroupRuleDescriptionsEgressRouter = t.router({
  getActionUpdateSecurityGroupRuleDescriptionsEgress: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        GroupId: v.optional(v.string()),
        GroupName: v.optional(v.string()),
        IpPermissions: v.optional(v.array(v.intersect([IpPermissionSchema, v.any()]))),
        SecurityGroupRuleDescription: v.optional(
          v.array(v.intersect([SecurityGroupRuleDescriptionSchema, v.any()])),
        ),
        Action: v.literal('UpdateSecurityGroupRuleDescriptionsEgress'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionUpdateSecurityGroupRuleDescriptionsEgress: t.procedure
    .input(
      v.object({
        Action: v.literal('UpdateSecurityGroupRuleDescriptionsEgress'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
