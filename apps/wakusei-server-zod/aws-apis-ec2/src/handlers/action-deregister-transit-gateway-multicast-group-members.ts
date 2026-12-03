import { os } from '@orpc/server'
import * as z from 'zod'
import { NetworkInterfaceIdSchema } from '../components'

export const getActionDeregisterTransitGatewayMulticastGroupMembers = os
  .route({
    method: 'GET',
    path: '/#Action=DeregisterTransitGatewayMulticastGroupMembers',
    description:
      'Deregisters the specified members (network interfaces) from the transit gateway multicast group.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      TransitGatewayMulticastDomainId: z.string().exactOptional(),
      GroupIpAddress: z.string().exactOptional(),
      NetworkInterfaceIds: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(NetworkInterfaceIdSchema, z.any())),
        )
        .exactOptional(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('DeregisterTransitGatewayMulticastGroupMembers'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeregisterTransitGatewayMulticastGroupMembers = os
  .route({
    method: 'POST',
    path: '/#Action=DeregisterTransitGatewayMulticastGroupMembers',
    description:
      'Deregisters the specified members (network interfaces) from the transit gateway multicast group.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('DeregisterTransitGatewayMulticastGroupMembers'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
