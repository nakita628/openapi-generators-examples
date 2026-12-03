import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { RequestIpamResourceTagSchema, TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateIpamPoolRouter = t.router({
  getActionCreateIpamPool: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        IpamScopeId: z.string(),
        Locale: z.string().exactOptional(),
        SourceIpamPoolId: z.string().exactOptional(),
        Description: z.string().exactOptional(),
        AddressFamily: z.enum(['ipv4', 'ipv6']),
        AutoImport: z.boolean().exactOptional(),
        PubliclyAdvertisable: z.boolean().exactOptional(),
        AllocationMinNetmaskLength: z.int().min(0).max(128).exactOptional(),
        AllocationMaxNetmaskLength: z.int().min(0).max(128).exactOptional(),
        AllocationDefaultNetmaskLength: z.int().min(0).max(128).exactOptional(),
        AllocationResourceTag: z
          .array(z.intersection(RequestIpamResourceTagSchema, z.any()))
          .exactOptional(),
        TagSpecification: z.array(z.intersection(TagSpecificationSchema, z.any())).exactOptional(),
        ClientToken: z.string().exactOptional(),
        AwsService: z.literal('ec2').exactOptional(),
        PublicIpSource: z.enum(['amazon', 'byoip']).exactOptional(),
        Action: z.literal('CreateIpamPool'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateIpamPool: t.procedure
    .input(z.object({ Action: z.literal('CreateIpamPool'), Version: z.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
