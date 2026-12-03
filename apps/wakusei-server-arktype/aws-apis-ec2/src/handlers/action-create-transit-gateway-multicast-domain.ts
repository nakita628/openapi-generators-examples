import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      TransitGatewayId: type('string'),
      'Options?': type({
        'Igmpv2Support?': type(Igmpv2SupportValueSchema).and(
          type('unknown').describe(
            'Specify whether to enable Internet Group Management Protocol (IGMP) version 2 for the transit gateway multicast domain.',
          ),
        ),
        'StaticSourcesSupport?': type(StaticSourcesSupportValueSchema).and(
          type('unknown').describe(
            'Specify whether to enable support for statically configuring multicast group sources for a domain.',
          ),
        ),
        'AutoAcceptSharedAssociations?': type(AutoAcceptSharedAssociationsValueSchema).and(
          type('unknown').describe(
            'Indicates whether to automatically accept cross-account subnet associations that are associated with the transit gateway multicast domain.',
          ),
        ),
      }).describe('The options for the transit gateway multicast domain.'),
      'TagSpecification?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagSpecificationSchema).and('unknown')).array(),
      ),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'CreateTransitGatewayMulticastDomain'"),
      Version: type("'2016-11-15'"),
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
    type({ Action: type("'CreateTransitGatewayMulticastDomain'"), Version: type("'2016-11-15'") }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
