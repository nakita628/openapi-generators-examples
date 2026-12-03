import { os } from '@orpc/server'
import * as v from 'valibot'
import { DynamicRoutingValueSchema, TagSpecificationSchema } from '../components'

export const getActionCreateTransitGatewayPeeringAttachment = os
  .route({
    method: 'GET',
    path: '/#Action=CreateTransitGatewayPeeringAttachment',
    description:
      '<p>Requests a transit gateway peering attachment between the specified transit gateway (requester) and a peer transit gateway (accepter). The peer transit gateway can be in your account or a different Amazon Web Services account.</p> <p>After you create the peering attachment, the owner of the accepter transit gateway must accept the attachment request.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      TransitGatewayId: v.string(),
      PeerTransitGatewayId: v.string(),
      PeerAccountId: v.string(),
      PeerRegion: v.string(),
      Options: v.optional(
        v.pipe(
          v.partial(
            v.object({
              DynamicRouting: v.intersect([
                DynamicRoutingValueSchema,
                v.pipe(
                  v.any(),
                  v.description('Indicates whether dynamic routing is enabled or disabled.'),
                ),
              ]),
            }),
          ),
          v.description(
            'Describes whether dynamic routing is enabled or disabled for the transit gateway peering request.',
          ),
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
      Action: v.literal('CreateTransitGatewayPeeringAttachment'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreateTransitGatewayPeeringAttachment = os
  .route({
    method: 'POST',
    path: '/#Action=CreateTransitGatewayPeeringAttachment',
    description:
      '<p>Requests a transit gateway peering attachment between the specified transit gateway (requester) and a peer transit gateway (accepter). The peer transit gateway can be in your account or a different Amazon Web Services account.</p> <p>After you create the peering attachment, the owner of the accepter transit gateway must accept the attachment request.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Action: v.literal('CreateTransitGatewayPeeringAttachment'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
