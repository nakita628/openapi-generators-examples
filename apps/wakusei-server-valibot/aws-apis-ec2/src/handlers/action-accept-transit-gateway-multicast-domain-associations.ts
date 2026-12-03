import { os } from '@orpc/server'
import * as v from 'valibot'
import { StringSchema } from '../components'

export const getActionAcceptTransitGatewayMulticastDomainAssociations = os
  .route({
    method: 'GET',
    path: '/#Action=AcceptTransitGatewayMulticastDomainAssociations',
    description: 'Accepts a request to associate subnets with a transit gateway multicast domain.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      TransitGatewayMulticastDomainId: v.optional(v.string()),
      TransitGatewayAttachmentId: v.optional(v.string()),
      SubnetIds: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([StringSchema, v.any()])),
        ),
      ),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Action: v.literal('AcceptTransitGatewayMulticastDomainAssociations'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionAcceptTransitGatewayMulticastDomainAssociations = os
  .route({
    method: 'POST',
    path: '/#Action=AcceptTransitGatewayMulticastDomainAssociations',
    description: 'Accepts a request to associate subnets with a transit gateway multicast domain.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Action: v.literal('AcceptTransitGatewayMulticastDomainAssociations'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
