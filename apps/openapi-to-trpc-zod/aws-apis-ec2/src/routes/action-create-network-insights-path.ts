import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  IpAddressSchema,
  RequestFilterPortRangeSchema,
  TagSpecificationSchema,
} from '../components'

const t = initTRPC.create()

export const ActionCreateNetworkInsightsPathRouter = t.router({
  getActionCreateNetworkInsightsPath: t.procedure
    .input(
      z.object({
        SourceIp: z
          .string()
          .regex(/^([0-9]{1,3}.){3}[0-9]{1,3}$/)
          .min(0)
          .max(15)
          .exactOptional(),
        DestinationIp: z
          .string()
          .regex(/^([0-9]{1,3}.){3}[0-9]{1,3}$/)
          .min(0)
          .max(15)
          .exactOptional(),
        Source: z.string(),
        Destination: z.string().exactOptional(),
        Protocol: z.enum(['tcp', 'udp']),
        DestinationPort: z.int().min(0).max(65535).exactOptional(),
        TagSpecification: z.array(z.intersection(TagSpecificationSchema, z.any())).exactOptional(),
        DryRun: z.boolean().exactOptional(),
        ClientToken: z.string(),
        FilterAtSource: z
          .object({
            SourceAddress: z
              .intersection(
                IpAddressSchema,
                z.any().meta({ description: 'The source IPv4 address.' }),
              )
              .exactOptional(),
            SourcePortRange: z
              .intersection(
                RequestFilterPortRangeSchema,
                z.any().meta({ description: 'The source port range.' }),
              )
              .exactOptional(),
            DestinationAddress: z
              .intersection(
                IpAddressSchema,
                z.any().meta({ description: 'The destination IPv4 address.' }),
              )
              .exactOptional(),
            DestinationPortRange: z
              .intersection(
                RequestFilterPortRangeSchema,
                z.any().meta({ description: 'The destination port range.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Describes a set of filters for a path analysis. Use path filters to scope the analysis when there can be multiple resulting paths.',
          })
          .exactOptional(),
        FilterAtDestination: z
          .object({
            SourceAddress: z
              .intersection(
                IpAddressSchema,
                z.any().meta({ description: 'The source IPv4 address.' }),
              )
              .exactOptional(),
            SourcePortRange: z
              .intersection(
                RequestFilterPortRangeSchema,
                z.any().meta({ description: 'The source port range.' }),
              )
              .exactOptional(),
            DestinationAddress: z
              .intersection(
                IpAddressSchema,
                z.any().meta({ description: 'The destination IPv4 address.' }),
              )
              .exactOptional(),
            DestinationPortRange: z
              .intersection(
                RequestFilterPortRangeSchema,
                z.any().meta({ description: 'The destination port range.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Describes a set of filters for a path analysis. Use path filters to scope the analysis when there can be multiple resulting paths.',
          })
          .exactOptional(),
        Action: z.literal('CreateNetworkInsightsPath'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateNetworkInsightsPath: t.procedure
    .input(
      z.object({
        Action: z.literal('CreateNetworkInsightsPath'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
