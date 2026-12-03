import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CreateTransitGatewayPeeringResponseSchema,
  GetTransitGatewayPeeringResponseSchema,
  TagSchema,
} from '../components'

export const postTransitGatewayPeerings = os
  .route({
    method: 'POST',
    path: '/transit-gateway-peerings',
    description: 'Creates a transit gateway peering connection.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      CoreNetworkId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^core-network-([0-9a-f]{8,17})$/),
          v.minCodePoints(0),
          v.maxCodePoints(50),
        ),
        v.description('The ID of a core network.'),
      ),
      TransitGatewayArn: v.pipe(
        v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(500)),
        v.description('The ARN of the transit gateway for the peering request.'),
      ),
      Tags: v.optional(
        v.pipe(
          v.array(TagSchema),
          v.description('The list of key-value tags associated with the request.'),
        ),
      ),
      ClientToken: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(256)),
          v.description('The client token associated with the request.'),
        ),
      ),
    }),
  )
  .output(CreateTransitGatewayPeeringResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTransitGatewayPeeringsPeeringId = os
  .route({
    method: 'GET',
    path: '/transit-gateway-peerings/{peeringId}',
    description: 'Returns information about a transit gateway peer.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      peeringId: v.pipe(
        v.string(),
        v.regex(/^peering-([0-9a-f]{8,17})$/),
        v.minCodePoints(0),
        v.maxCodePoints(50),
      ),
    }),
  )
  .output(GetTransitGatewayPeeringResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
