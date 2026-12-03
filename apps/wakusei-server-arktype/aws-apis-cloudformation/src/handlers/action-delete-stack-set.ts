import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeleteStackSet = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteStackSet',
    description:
      'Deletes a stack set. Before you can delete a stack set, all its member stack instances must be deleted. For more information about how to complete this, see <a>DeleteStackInstances</a>.',
    successDescription: 'Success',
  })
  .input(
    type({
      StackSetName: type('string'),
      'CallAs?': type("'SELF' | 'DELEGATED_ADMIN'"),
      Action: type("'DeleteStackSet'"),
      Version: type("'2010-05-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteStackSet = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteStackSet',
    description:
      'Deletes a stack set. Before you can delete a stack set, all its member stack instances must be deleted. For more information about how to complete this, see <a>DeleteStackInstances</a>.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DeleteStackSet'"), Version: type("'2010-05-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
