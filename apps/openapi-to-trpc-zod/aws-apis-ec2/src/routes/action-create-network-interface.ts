import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  InstanceIpv6AddressSchema,
  Ipv4PrefixSpecificationRequestSchema,
  Ipv6PrefixSpecificationRequestSchema,
  PrivateIpAddressSpecificationSchema,
  SecurityGroupIdSchema,
  TagSpecificationSchema,
} from '../components'

const t = initTRPC.create()

export const ActionCreateNetworkInterfaceRouter = t.router({
  getActionCreateNetworkInterface: t.procedure
    .input(
      z.object({
        Description: z.string().exactOptional(),
        DryRun: z.boolean().exactOptional(),
        SecurityGroupId: z.array(z.intersection(SecurityGroupIdSchema, z.any())).exactOptional(),
        Ipv6AddressCount: z.int().exactOptional(),
        Ipv6Addresses: z.array(z.intersection(InstanceIpv6AddressSchema, z.any())).exactOptional(),
        PrivateIpAddress: z.string().exactOptional(),
        PrivateIpAddresses: z
          .array(z.intersection(PrivateIpAddressSpecificationSchema, z.any()))
          .exactOptional(),
        SecondaryPrivateIpAddressCount: z.int().exactOptional(),
        Ipv4Prefix: z
          .array(z.intersection(Ipv4PrefixSpecificationRequestSchema, z.any()))
          .exactOptional(),
        Ipv4PrefixCount: z.int().exactOptional(),
        Ipv6Prefix: z
          .array(z.intersection(Ipv6PrefixSpecificationRequestSchema, z.any()))
          .exactOptional(),
        Ipv6PrefixCount: z.int().exactOptional(),
        InterfaceType: z.enum(['efa', 'branch', 'trunk']).exactOptional(),
        SubnetId: z.string(),
        TagSpecification: z.array(z.intersection(TagSpecificationSchema, z.any())).exactOptional(),
        ClientToken: z.string().exactOptional(),
        Action: z.literal('CreateNetworkInterface'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateNetworkInterface: t.procedure
    .input(
      z.object({ Action: z.literal('CreateNetworkInterface'), Version: z.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
