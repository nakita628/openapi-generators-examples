import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeleteNatGateway = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteNatGateway',
    description:
      'Deletes the specified NAT gateway. Deleting a public NAT gateway disassociates its Elastic IP address, but does not release the address from your account. Deleting a NAT gateway does not delete any NAT gateway routes in your route tables.',
    successDescription: 'Success',
  })
  .input(
    type({
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      NatGatewayId: type('string'),
      Action: type("'DeleteNatGateway'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteNatGateway = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteNatGateway',
    description:
      'Deletes the specified NAT gateway. Deleting a public NAT gateway disassociates its Elastic IP address, but does not release the address from your account. Deleting a NAT gateway does not delete any NAT gateway routes in your route tables.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DeleteNatGateway'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
