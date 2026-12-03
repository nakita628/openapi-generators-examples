import { os } from '@orpc/server'
import * as z from 'zod'
import { StringSchema } from '../components'

export const getActionRejectTransitGatewayMulticastDomainAssociations = os
  .route({
    method: 'GET',
    path: '/#Action=RejectTransitGatewayMulticastDomainAssociations',
    description:
      'Rejects a request to associate cross-account subnets with a transit gateway multicast domain.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      TransitGatewayMulticastDomainId: z.string().exactOptional(),
      TransitGatewayAttachmentId: z.string().exactOptional(),
      SubnetIds: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(StringSchema, z.any())),
        )
        .exactOptional(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('RejectTransitGatewayMulticastDomainAssociations'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionRejectTransitGatewayMulticastDomainAssociations = os
  .route({
    method: 'POST',
    path: '/#Action=RejectTransitGatewayMulticastDomainAssociations',
    description:
      'Rejects a request to associate cross-account subnets with a transit gateway multicast domain.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('RejectTransitGatewayMulticastDomainAssociations'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
