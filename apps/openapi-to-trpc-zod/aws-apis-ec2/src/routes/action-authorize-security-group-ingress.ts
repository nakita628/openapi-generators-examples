import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { IpPermissionSchema, TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionAuthorizeSecurityGroupIngressRouter = t.router({
  getActionAuthorizeSecurityGroupIngress: t.procedure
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
        TagSpecification: z.array(z.intersection(TagSpecificationSchema, z.any())).exactOptional(),
        Action: z.literal('AuthorizeSecurityGroupIngress'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAuthorizeSecurityGroupIngress: t.procedure
    .input(
      z.object({
        Action: z.literal('AuthorizeSecurityGroupIngress'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
