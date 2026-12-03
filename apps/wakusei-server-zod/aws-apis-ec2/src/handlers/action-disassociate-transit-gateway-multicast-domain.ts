import { os } from '@orpc/server'
import * as z from 'zod'
import { SubnetIdSchema } from '../components'

export const getActionDisassociateTransitGatewayMulticastDomain = os
  .route({
    method: 'GET',
    path: '/#Action=DisassociateTransitGatewayMulticastDomain',
    description: 'Disassociates the specified subnets from the transit gateway multicast domain. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      TransitGatewayMulticastDomainId: z.string(),
      TransitGatewayAttachmentId: z.string(),
      SubnetIds: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(SubnetIdSchema, z.any())),
      ),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('DisassociateTransitGatewayMulticastDomain'),
      Version: z.literal('2016-11-15'),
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
    z.object({
      Action: z.literal('DisassociateTransitGatewayMulticastDomain'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
