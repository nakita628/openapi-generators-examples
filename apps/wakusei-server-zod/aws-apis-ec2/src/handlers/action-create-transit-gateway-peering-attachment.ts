import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      TransitGatewayId: z.string(),
      PeerTransitGatewayId: z.string(),
      PeerAccountId: z.string(),
      PeerRegion: z.string(),
      Options: z
        .object({
          DynamicRouting: z
            .intersection(
              DynamicRoutingValueSchema,
              z
                .any()
                .meta({ description: 'Indicates whether dynamic routing is enabled or disabled.' }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'Describes whether dynamic routing is enabled or disabled for the transit gateway peering request.',
        })
        .exactOptional(),
      TagSpecification: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(TagSpecificationSchema, z.any())),
        )
        .exactOptional(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('CreateTransitGatewayPeeringAttachment'),
      Version: z.literal('2016-11-15'),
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
    z.object({
      Action: z.literal('CreateTransitGatewayPeeringAttachment'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
