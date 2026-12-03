import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDisassociateTransitGatewayPolicyTable = os
  .route({
    method: 'GET',
    path: '/#Action=DisassociateTransitGatewayPolicyTable',
    description: 'Removes the association between an an attachment and a policy table.',
    successDescription: 'Success',
  })
  .input(
    type({
      TransitGatewayPolicyTableId: type('string'),
      TransitGatewayAttachmentId: type('string'),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'DisassociateTransitGatewayPolicyTable'"),
      Version: type("'2016-11-15'"),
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
    type({
      Action: type("'DisassociateTransitGatewayPolicyTable'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
