import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeleteSubnet = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteSubnet',
    description:
      'Deletes the specified subnet. You must terminate all running instances in the subnet before you can delete the subnet.',
    successDescription: 'Success',
  })
  .input(
    type({
      SubnetId: type('string'),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'DeleteSubnet'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteSubnet = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteSubnet',
    description:
      'Deletes the specified subnet. You must terminate all running instances in the subnet before you can delete the subnet.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DeleteSubnet'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
