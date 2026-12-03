import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionCancelBundleTask = os
  .route({
    method: 'GET',
    path: '/#Action=CancelBundleTask',
    description: 'Cancels a bundling operation for an instance store-backed Windows instance.',
    successDescription: 'Success',
  })
  .input(
    type({
      BundleId: type('string'),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'CancelBundleTask'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCancelBundleTask = os
  .route({
    method: 'POST',
    path: '/#Action=CancelBundleTask',
    description: 'Cancels a bundling operation for an instance store-backed Windows instance.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'CancelBundleTask'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
