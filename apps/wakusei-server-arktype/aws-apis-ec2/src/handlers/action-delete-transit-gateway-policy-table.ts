import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeleteTransitGatewayPolicyTable = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteTransitGatewayPolicyTable',
    description: 'Deletes the specified transit gateway policy table.',
    successDescription: 'Success',
  })
  .input(
    type({
      TransitGatewayPolicyTableId: type('string'),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'DeleteTransitGatewayPolicyTable'"),
      Version: type("'2016-11-15'"),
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
  .input(type({ Action: type("'DeleteTransitGatewayPolicyTable'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
