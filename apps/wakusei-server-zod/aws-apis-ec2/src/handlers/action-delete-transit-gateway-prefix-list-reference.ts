import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeleteTransitGatewayPrefixListReference = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteTransitGatewayPrefixListReference',
    description:
      'Deletes a reference (route) to a prefix list in a specified transit gateway route table.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      TransitGatewayRouteTableId: z.string(),
      PrefixListId: z.string(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('DeleteTransitGatewayPrefixListReference'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteTransitGatewayPrefixListReference = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteTransitGatewayPrefixListReference',
    description:
      'Deletes a reference (route) to a prefix list in a specified transit gateway route table.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('DeleteTransitGatewayPrefixListReference'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
