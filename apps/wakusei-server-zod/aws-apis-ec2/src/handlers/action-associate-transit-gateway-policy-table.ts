import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionAssociateTransitGatewayPolicyTable = os
  .route({
    method: 'GET',
    path: '/#Action=AssociateTransitGatewayPolicyTable',
    description:
      'Associates the specified transit gateway attachment with a transit gateway policy table.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      TransitGatewayPolicyTableId: z.string(),
      TransitGatewayAttachmentId: z.string(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('AssociateTransitGatewayPolicyTable'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionAssociateTransitGatewayPolicyTable = os
  .route({
    method: 'POST',
    path: '/#Action=AssociateTransitGatewayPolicyTable',
    description:
      'Associates the specified transit gateway attachment with a transit gateway policy table.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('AssociateTransitGatewayPolicyTable'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
