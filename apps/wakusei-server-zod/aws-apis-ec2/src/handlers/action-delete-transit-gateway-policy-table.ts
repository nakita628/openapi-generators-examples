import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeleteTransitGatewayPolicyTable = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteTransitGatewayPolicyTable',
    description: 'Deletes the specified transit gateway policy table.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      TransitGatewayPolicyTableId: z.string(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('DeleteTransitGatewayPolicyTable'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteTransitGatewayPolicyTable = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteTransitGatewayPolicyTable',
    description: 'Deletes the specified transit gateway policy table.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('DeleteTransitGatewayPolicyTable'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
