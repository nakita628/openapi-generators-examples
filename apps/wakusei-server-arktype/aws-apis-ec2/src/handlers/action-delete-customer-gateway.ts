import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeleteCustomerGateway = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteCustomerGateway',
    description:
      'Deletes the specified customer gateway. You must delete the VPN connection before you can delete the customer gateway.',
    successDescription: 'Success',
  })
  .input(
    type({
      CustomerGatewayId: type('string'),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'DeleteCustomerGateway'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteCustomerGateway = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteCustomerGateway',
    description:
      'Deletes the specified customer gateway. You must delete the VPN connection before you can delete the customer gateway.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DeleteCustomerGateway'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
