import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionAssociateTransitGatewayPolicyTable = os
  .route({
    method: 'GET',
    path: '/#Action=AssociateTransitGatewayPolicyTable',
    description:
      'Associates the specified transit gateway attachment with a transit gateway policy table.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      TransitGatewayPolicyTableId: v.string(),
      TransitGatewayAttachmentId: v.string(),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Action: v.literal('AssociateTransitGatewayPolicyTable'),
      Version: v.literal('2016-11-15'),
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
    v.object({
      Action: v.literal('AssociateTransitGatewayPolicyTable'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
