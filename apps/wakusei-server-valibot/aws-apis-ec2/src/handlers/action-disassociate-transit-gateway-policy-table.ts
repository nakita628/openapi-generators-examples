import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDisassociateTransitGatewayPolicyTable = os
  .route({
    method: 'GET',
    path: '/#Action=DisassociateTransitGatewayPolicyTable',
    description: 'Removes the association between an an attachment and a policy table.',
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
      Action: v.literal('DisassociateTransitGatewayPolicyTable'),
      Version: v.literal('2016-11-15'),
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
    v.object({
      Action: v.literal('DisassociateTransitGatewayPolicyTable'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
