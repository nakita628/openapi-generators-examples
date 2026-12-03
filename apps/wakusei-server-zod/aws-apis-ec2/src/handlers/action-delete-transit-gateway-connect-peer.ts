import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeleteTransitGatewayConnectPeer = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteTransitGatewayConnectPeer',
    description: 'Deletes the specified Connect peer.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      TransitGatewayConnectPeerId: z.string(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('DeleteTransitGatewayConnectPeer'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteTransitGatewayConnectPeer = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteTransitGatewayConnectPeer',
    description: 'Deletes the specified Connect peer.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('DeleteTransitGatewayConnectPeer'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
