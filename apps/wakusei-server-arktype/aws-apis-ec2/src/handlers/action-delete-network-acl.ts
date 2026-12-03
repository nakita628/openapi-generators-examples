import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeleteNetworkAcl = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteNetworkAcl',
    description:
      "Deletes the specified network ACL. You can't delete the ACL if it's associated with any subnets. You can't delete the default network ACL.",
    successDescription: 'Success',
  })
  .input(
    type({
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      NetworkAclId: type('string'),
      Action: type("'DeleteNetworkAcl'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteNetworkAcl = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteNetworkAcl',
    description:
      "Deletes the specified network ACL. You can't delete the ACL if it's associated with any subnets. You can't delete the default network ACL.",
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DeleteNetworkAcl'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
