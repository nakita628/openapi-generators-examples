import { os } from '@orpc/server'
import { type } from 'arktype'
import { UserIdSchema } from '../components'

export const getActionModifyUserGroup = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyUserGroup',
    description: 'Changes the list of users that belong to the user group.',
    successDescription: 'Success',
  })
  .input(
    type({
      UserGroupId: type('string'),
      'UserIdsToAdd?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(UserIdSchema).array()).and(type('unknown[] >= 1')),
      ),
      'UserIdsToRemove?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(UserIdSchema).array()).and(type('unknown[] >= 1')),
      ),
      Action: type("'ModifyUserGroup'"),
      Version: type("'2015-02-02'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyUserGroup = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyUserGroup',
    description: 'Changes the list of users that belong to the user group.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'ModifyUserGroup'"), Version: type("'2015-02-02'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
