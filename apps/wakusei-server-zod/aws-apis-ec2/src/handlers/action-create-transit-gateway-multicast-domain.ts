import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AutoAcceptSharedAssociationsValueSchema,
  Igmpv2SupportValueSchema,
  StaticSourcesSupportValueSchema,
  TagSpecificationSchema,
} from '../components'

export const getActionCreateTransitGatewayMulticastDomain = os
  .route({
    method: 'GET',
    path: '/#Action=CreateTransitGatewayMulticastDomain',
    description:
      '<p>Creates a multicast domain using the specified transit gateway.</p> <p>The transit gateway must be in the available state before you create a domain. Use <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DescribeTransitGateways.html">DescribeTransitGateways</a> to see the state of transit gateway.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      TransitGatewayId: z.string(),
      Options: z
        .object({
          Igmpv2Support: z
            .intersection(
              Igmpv2SupportValueSchema,
              z
                .any()
                .meta({
                  description:
                    'Specify whether to enable Internet Group Management Protocol (IGMP) version 2 for the transit gateway multicast domain.',
                }),
            )
            .exactOptional(),
          StaticSourcesSupport: z
            .intersection(
              StaticSourcesSupportValueSchema,
              z
                .any()
                .meta({
                  description:
                    'Specify whether to enable support for statically configuring multicast group sources for a domain.',
                }),
            )
            .exactOptional(),
          AutoAcceptSharedAssociations: z
            .intersection(
              AutoAcceptSharedAssociationsValueSchema,
              z
                .any()
                .meta({
                  description:
                    'Indicates whether to automatically accept cross-account subnet associations that are associated with the transit gateway multicast domain.',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'The options for the transit gateway multicast domain.' })
        .exactOptional(),
      TagSpecification: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(TagSpecificationSchema, z.any())),
        )
        .exactOptional(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('CreateTransitGatewayMulticastDomain'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreateTransitGatewayMulticastDomain = os
  .route({
    method: 'POST',
    path: '/#Action=CreateTransitGatewayMulticastDomain',
    description:
      '<p>Creates a multicast domain using the specified transit gateway.</p> <p>The transit gateway must be in the available state before you create a domain. Use <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DescribeTransitGateways.html">DescribeTransitGateways</a> to see the state of transit gateway.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('CreateTransitGatewayMulticastDomain'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
