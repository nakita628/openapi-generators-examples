import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { IpPermissionSchema, SecurityGroupRuleDescriptionSchema } from '../components'

const t = initTRPC.create()

export const ActionUpdateSecurityGroupRuleDescriptionsIngressRouter = t.router({
  getActionUpdateSecurityGroupRuleDescriptionsIngress: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        GroupId: z.string().exactOptional(),
        GroupName: z.string().exactOptional(),
        IpPermissions: z.array(z.intersection(IpPermissionSchema, z.any())).exactOptional(),
        SecurityGroupRuleDescription: z
          .array(z.intersection(SecurityGroupRuleDescriptionSchema, z.any()))
          .exactOptional(),
        Action: z.literal('UpdateSecurityGroupRuleDescriptionsIngress'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionUpdateSecurityGroupRuleDescriptionsIngress: t.procedure
    .input(
      z.object({
        Action: z.literal('UpdateSecurityGroupRuleDescriptionsIngress'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
