import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeleteNetworkInterfacePermission = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteNetworkInterfacePermission',
    description:
      "Deletes a permission for a network interface. By default, you cannot delete the permission if the account for which you're removing the permission has attached the network interface to an instance. However, you can force delete the permission, regardless of any attachment.",
    successDescription: 'Success',
  })
  .input(
    type({
      NetworkInterfacePermissionId: type('string'),
      'Force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'DeleteNetworkInterfacePermission'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteNetworkInterfacePermission = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteNetworkInterfacePermission',
    description:
      "Deletes a permission for a network interface. By default, you cannot delete the permission if the account for which you're removing the permission has attached the network interface to an instance. However, you can force delete the permission, regardless of any attachment.",
    successDescription: 'Success',
  })
  .input(
    type({ Action: type("'DeleteNetworkInterfacePermission'"), Version: type("'2016-11-15'") }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
