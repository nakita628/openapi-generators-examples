import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { IpPermissionSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const ActionRevokeSecurityGroupEgressRouter = t.router({
  getActionRevokeSecurityGroupEgress: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        GroupId: z.string(),
        IpPermissions: z.array(z.intersection(IpPermissionSchema, z.any())).exactOptional(),
        SecurityGroupRuleId: z.array(z.intersection(StringSchema, z.any())).exactOptional(),
        CidrIp: z.string().exactOptional(),
        FromPort: z.int().exactOptional(),
        IpProtocol: z.string().exactOptional(),
        ToPort: z.int().exactOptional(),
        SourceSecurityGroupName: z.string().exactOptional(),
        SourceSecurityGroupOwnerId: z.string().exactOptional(),
        Action: z.literal('RevokeSecurityGroupEgress'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRevokeSecurityGroupEgress: t.procedure
    .input(
      z.object({
        Action: z.literal('RevokeSecurityGroupEgress'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
