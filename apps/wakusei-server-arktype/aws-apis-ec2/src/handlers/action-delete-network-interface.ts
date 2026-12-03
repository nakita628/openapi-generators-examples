import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeleteNetworkInterface = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteNetworkInterface',
    description:
      'Deletes the specified network interface. You must detach the network interface before you can delete it.',
    successDescription: 'Success',
  })
  .input(
    type({
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      NetworkInterfaceId: type('string'),
      Action: type("'DeleteNetworkInterface'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteNetworkInterface = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteNetworkInterface',
    description:
      'Deletes the specified network interface. You must detach the network interface before you can delete it.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DeleteNetworkInterface'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
