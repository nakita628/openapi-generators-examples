import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      CoreNetworkId: z
        .string()
        .regex(/^core-network-([0-9a-f]{8,17})$/)
        .min(0)
        .max(50)
        .meta({ description: 'The ID of a core network.' }),
      TransitGatewayArn: z
        .string()
        .regex(/[\s\S]*/)
        .min(0)
        .max(500)
        .meta({ description: 'The ARN of the transit gateway for the peering request.' }),
      Tags: z
        .array(TagSchema)
        .meta({ description: 'The list of key-value tags associated with the request.' })
        .exactOptional(),
      ClientToken: z
        .string()
        .regex(/[\s\S]*/)
        .min(0)
        .max(256)
        .meta({ description: 'The client token associated with the request.' })
        .exactOptional(),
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
    z.object({
      peeringId: z
        .string()
        .regex(/^peering-([0-9a-f]{8,17})$/)
        .min(0)
        .max(50),
    }),
  )
  .output(GetTransitGatewayPeeringResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
