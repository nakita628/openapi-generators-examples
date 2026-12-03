import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionApplyEnvironmentManagedAction = os
  .route({
    method: 'GET',
    path: '/#Action=ApplyEnvironmentManagedAction',
    description:
      'Applies a scheduled managed action immediately. A managed action can be applied only if its status is <code>Scheduled</code>. Get the status and action ID of a managed action with <a>DescribeEnvironmentManagedActions</a>.',
    successDescription: 'Success',
  })
  .input(
    type({
      'EnvironmentName?': type('string'),
      'EnvironmentId?': type('string'),
      ActionId: type('string'),
      Action: type("'ApplyEnvironmentManagedAction'"),
      Version: type("'2010-12-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionApplyEnvironmentManagedAction = os
  .route({
    method: 'POST',
    path: '/#Action=ApplyEnvironmentManagedAction',
    description:
      'Applies a scheduled managed action immediately. A managed action can be applied only if its status is <code>Scheduled</code>. Get the status and action ID of a managed action with <a>DescribeEnvironmentManagedActions</a>.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'ApplyEnvironmentManagedAction'"), Version: type("'2010-12-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
