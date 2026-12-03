import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      CoreNetworkId: type('string')
        .and(/^core-network-([0-9a-f]{8,17})$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('The ID of a core network.'),
      TransitGatewayArn: type('string')
        .and(/[\s\S]*/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
        .describe('The ARN of the transit gateway for the peering request.'),
      'Tags?': type(TagSchema)
        .array()
        .describe('The list of key-value tags associated with the request.'),
      'ClientToken?': type('string')
        .and(/[\s\S]*/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The client token associated with the request.'),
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
    type({
      peeringId: type('string')
        .and(/^peering-([0-9a-f]{8,17})$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    }),
  )
  .output(GetTransitGatewayPeeringResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
