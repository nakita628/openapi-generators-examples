import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionAssociateTransitGatewayPolicyTable = os
  .route({
    method: 'GET',
    path: '/#Action=AssociateTransitGatewayPolicyTable',
    description:
      'Associates the specified transit gateway attachment with a transit gateway policy table.',
    successDescription: 'Success',
  })
  .input(
    type({
      TransitGatewayPolicyTableId: type('string'),
      TransitGatewayAttachmentId: type('string'),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'AssociateTransitGatewayPolicyTable'"),
      Version: type("'2016-11-15'"),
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
    type({ Action: type("'AssociateTransitGatewayPolicyTable'"), Version: type("'2016-11-15'") }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
