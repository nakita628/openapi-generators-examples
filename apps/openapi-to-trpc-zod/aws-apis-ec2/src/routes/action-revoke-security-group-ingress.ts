import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { IpPermissionSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const ActionRevokeSecurityGroupIngressRouter = t.router({
  getActionRevokeSecurityGroupIngress: t.procedure
    .input(
      z.object({
        CidrIp: z.string().exactOptional(),
        FromPort: z.int().exactOptional(),
        GroupId: z.string().exactOptional(),
        GroupName: z.string().exactOptional(),
        IpPermissions: z.array(z.intersection(IpPermissionSchema, z.any())).exactOptional(),
        IpProtocol: z.string().exactOptional(),
        SourceSecurityGroupName: z.string().exactOptional(),
        SourceSecurityGroupOwnerId: z.string().exactOptional(),
        ToPort: z.int().exactOptional(),
        DryRun: z.boolean().exactOptional(),
        SecurityGroupRuleId: z.array(z.intersection(StringSchema, z.any())).exactOptional(),
        Action: z.literal('RevokeSecurityGroupIngress'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRevokeSecurityGroupIngress: t.procedure
    .input(
      z.object({
        Action: z.literal('RevokeSecurityGroupIngress'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
