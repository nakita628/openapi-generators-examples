import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        Description: v.optional(v.string()),
        DryRun: v.optional(v.boolean()),
        SecurityGroupId: v.optional(v.array(v.intersect([SecurityGroupIdSchema, v.any()]))),
        Ipv6AddressCount: v.optional(v.pipe(v.number(), v.integer())),
        Ipv6Addresses: v.optional(v.array(v.intersect([InstanceIpv6AddressSchema, v.any()]))),
        PrivateIpAddress: v.optional(v.string()),
        PrivateIpAddresses: v.optional(
          v.array(v.intersect([PrivateIpAddressSpecificationSchema, v.any()])),
        ),
        SecondaryPrivateIpAddressCount: v.optional(v.pipe(v.number(), v.integer())),
        Ipv4Prefix: v.optional(
          v.array(v.intersect([Ipv4PrefixSpecificationRequestSchema, v.any()])),
        ),
        Ipv4PrefixCount: v.optional(v.pipe(v.number(), v.integer())),
        Ipv6Prefix: v.optional(
          v.array(v.intersect([Ipv6PrefixSpecificationRequestSchema, v.any()])),
        ),
        Ipv6PrefixCount: v.optional(v.pipe(v.number(), v.integer())),
        InterfaceType: v.optional(v.picklist(['efa', 'branch', 'trunk'])),
        SubnetId: v.string(),
        TagSpecification: v.optional(v.array(v.intersect([TagSpecificationSchema, v.any()]))),
        ClientToken: v.optional(v.string()),
        Action: v.literal('CreateNetworkInterface'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateNetworkInterface: t.procedure
    .input(
      v.object({ Action: v.literal('CreateNetworkInterface'), Version: v.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
