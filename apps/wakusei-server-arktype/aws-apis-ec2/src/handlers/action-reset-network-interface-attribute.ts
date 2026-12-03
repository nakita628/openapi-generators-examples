import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionResetNetworkInterfaceAttribute = os
  .route({
    method: 'GET',
    path: '/#Action=ResetNetworkInterfaceAttribute',
    description:
      'Resets a network interface attribute. You can specify only one attribute at a time.',
    successDescription: 'Success',
  })
  .input(
    type({
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      NetworkInterfaceId: type('string'),
      'SourceDestCheck?': type('string'),
      Action: type("'ResetNetworkInterfaceAttribute'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionResetNetworkInterfaceAttribute = os
  .route({
    method: 'POST',
    path: '/#Action=ResetNetworkInterfaceAttribute',
    description:
      'Resets a network interface attribute. You can specify only one attribute at a time.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'ResetNetworkInterfaceAttribute'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
