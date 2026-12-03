import { os } from '@orpc/server'
import * as z from 'zod'
import {
  IpAddressSchema,
  RequestFilterPortRangeSchema,
  TagSpecificationSchema,
} from '../components'

export const getActionCreateNetworkInsightsPath = os
  .route({
    method: 'GET',
    path: '/#Action=CreateNetworkInsightsPath',
    description:
      '<p>Creates a path to analyze for reachability.</p> <p>Reachability Analyzer enables you to analyze and debug network reachability between two resources in your virtual private cloud (VPC). For more information, see the <a href="https://docs.aws.amazon.com/vpc/latest/reachability/">Reachability Analyzer Guide</a>.</p>',
    successDescription: 'Success',
  })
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
      DestinationPort: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(65535),
        )
        .exactOptional(),
      TagSpecification: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(TagSpecificationSchema, z.any())),
        )
        .exactOptional(),
      DryRun: z.stringbool().exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreateNetworkInsightsPath = os
  .route({
    method: 'POST',
    path: '/#Action=CreateNetworkInsightsPath',
    description:
      '<p>Creates a path to analyze for reachability.</p> <p>Reachability Analyzer enables you to analyze and debug network reachability between two resources in your virtual private cloud (VPC). For more information, see the <a href="https://docs.aws.amazon.com/vpc/latest/reachability/">Reachability Analyzer Guide</a>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({ Action: z.literal('CreateNetworkInsightsPath'), Version: z.literal('2016-11-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
