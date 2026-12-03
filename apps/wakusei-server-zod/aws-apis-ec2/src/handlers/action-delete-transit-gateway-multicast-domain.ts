import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeleteTransitGatewayMulticastDomain = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteTransitGatewayMulticastDomain',
    description: 'Deletes the specified transit gateway multicast domain.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      TransitGatewayMulticastDomainId: z.string(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('DeleteTransitGatewayMulticastDomain'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteTransitGatewayMulticastDomain = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteTransitGatewayMulticastDomain',
    description: 'Deletes the specified transit gateway multicast domain.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('DeleteTransitGatewayMulticastDomain'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
