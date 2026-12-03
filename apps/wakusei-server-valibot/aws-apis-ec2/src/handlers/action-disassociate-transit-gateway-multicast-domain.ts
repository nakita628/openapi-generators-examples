import { os } from '@orpc/server'
import * as v from 'valibot'
import { SubnetIdSchema } from '../components'

export const getActionDisassociateTransitGatewayMulticastDomain = os
  .route({
    method: 'GET',
    path: '/#Action=DisassociateTransitGatewayMulticastDomain',
    description: 'Disassociates the specified subnets from the transit gateway multicast domain. ',
    successDescription: 'Success',
  })
  .input(
    v.object({
      TransitGatewayMulticastDomainId: v.string(),
      TransitGatewayAttachmentId: v.string(),
      SubnetIds: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.intersect([SubnetIdSchema, v.any()])),
      ),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Action: v.literal('DisassociateTransitGatewayMulticastDomain'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDisassociateTransitGatewayMulticastDomain = os
  .route({
    method: 'POST',
    path: '/#Action=DisassociateTransitGatewayMulticastDomain',
    description: 'Disassociates the specified subnets from the transit gateway multicast domain. ',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Action: v.literal('DisassociateTransitGatewayMulticastDomain'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
