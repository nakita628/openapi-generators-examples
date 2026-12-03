import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      TransitGatewayId: v.string(),
      Options: v.optional(
        v.pipe(
          v.partial(
            v.object({
              Igmpv2Support: v.intersect([
                Igmpv2SupportValueSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Specify whether to enable Internet Group Management Protocol (IGMP) version 2 for the transit gateway multicast domain.',
                  ),
                ),
              ]),
              StaticSourcesSupport: v.intersect([
                StaticSourcesSupportValueSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Specify whether to enable support for statically configuring multicast group sources for a domain.',
                  ),
                ),
              ]),
              AutoAcceptSharedAssociations: v.intersect([
                AutoAcceptSharedAssociationsValueSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Indicates whether to automatically accept cross-account subnet associations that are associated with the transit gateway multicast domain.',
                  ),
                ),
              ]),
            }),
          ),
          v.description('The options for the transit gateway multicast domain.'),
        ),
      ),
      TagSpecification: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([TagSpecificationSchema, v.any()])),
        ),
      ),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Action: v.literal('CreateTransitGatewayMulticastDomain'),
      Version: v.literal('2016-11-15'),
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
    v.object({
      Action: v.literal('CreateTransitGatewayMulticastDomain'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
