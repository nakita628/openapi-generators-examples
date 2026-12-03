import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { IpPermissionSchema, TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionAuthorizeSecurityGroupEgressRouter = t.router({
  getActionAuthorizeSecurityGroupEgress: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        GroupId: z.string(),
        IpPermissions: z.array(z.intersection(IpPermissionSchema, z.any())).exactOptional(),
        TagSpecification: z.array(z.intersection(TagSpecificationSchema, z.any())).exactOptional(),
        CidrIp: z.string().exactOptional(),
        FromPort: z.int().exactOptional(),
        IpProtocol: z.string().exactOptional(),
        ToPort: z.int().exactOptional(),
        SourceSecurityGroupName: z.string().exactOptional(),
        SourceSecurityGroupOwnerId: z.string().exactOptional(),
        Action: z.literal('AuthorizeSecurityGroupEgress'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAuthorizeSecurityGroupEgress: t.procedure
    .input(
      z.object({
        Action: z.literal('AuthorizeSecurityGroupEgress'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
