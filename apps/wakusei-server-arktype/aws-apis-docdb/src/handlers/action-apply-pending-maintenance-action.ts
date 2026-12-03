import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionApplyPendingMaintenanceAction = os
  .route({
    method: 'GET',
    path: '/#Action=ApplyPendingMaintenanceAction',
    description:
      'Applies a pending maintenance action to a resource (for example, to an Amazon DocumentDB instance).',
    successDescription: 'Success',
  })
  .input(
    type({
      ResourceIdentifier: type('string'),
      ApplyAction: type('string'),
      OptInType: type('string'),
      Action: type("'ApplyPendingMaintenanceAction'"),
      Version: type("'2014-10-31'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionApplyPendingMaintenanceAction = os
  .route({
    method: 'POST',
    path: '/#Action=ApplyPendingMaintenanceAction',
    description:
      'Applies a pending maintenance action to a resource (for example, to an Amazon DocumentDB instance).',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'ApplyPendingMaintenanceAction'"), Version: type("'2014-10-31'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
