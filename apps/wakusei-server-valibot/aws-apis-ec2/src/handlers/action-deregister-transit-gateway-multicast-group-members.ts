import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      TransitGatewayMulticastDomainId: v.optional(v.string()),
      GroupIpAddress: v.optional(v.string()),
      NetworkInterfaceIds: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([NetworkInterfaceIdSchema, v.any()])),
        ),
      ),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Action: v.literal('DeregisterTransitGatewayMulticastGroupMembers'),
      Version: v.literal('2016-11-15'),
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
    v.object({
      Action: v.literal('DeregisterTransitGatewayMulticastGroupMembers'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
