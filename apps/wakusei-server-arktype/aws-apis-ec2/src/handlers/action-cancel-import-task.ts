import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionCancelImportTask = os
  .route({
    method: 'GET',
    path: '/#Action=CancelImportTask',
    description: 'Cancels an in-process import virtual machine or import snapshot task.',
    successDescription: 'Success',
  })
  .input(
    type({
      'CancelReason?': type('string'),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'ImportTaskId?': type('string'),
      Action: type("'CancelImportTask'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCancelImportTask = os
  .route({
    method: 'POST',
    path: '/#Action=CancelImportTask',
    description: 'Cancels an in-process import virtual machine or import snapshot task.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'CancelImportTask'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
