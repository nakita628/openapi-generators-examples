import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDisassociateTransitGatewayPolicyTable = os
  .route({
    method: 'GET',
    path: '/#Action=DisassociateTransitGatewayPolicyTable',
    description: 'Removes the association between an an attachment and a policy table.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      TransitGatewayPolicyTableId: z.string(),
      TransitGatewayAttachmentId: z.string(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('DisassociateTransitGatewayPolicyTable'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDisassociateTransitGatewayPolicyTable = os
  .route({
    method: 'POST',
    path: '/#Action=DisassociateTransitGatewayPolicyTable',
    description: 'Removes the association between an an attachment and a policy table.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('DisassociateTransitGatewayPolicyTable'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
