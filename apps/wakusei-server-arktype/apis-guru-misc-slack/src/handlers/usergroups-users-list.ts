import { os } from '@orpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema, DefsUserIdSchema } from '../components'

export const getUsergroupsUsersList = os
  .route({
    method: 'GET',
    path: '/usergroups.users.list',
    tags: ['usergroups.users', 'usergroups'],
    description: 'List all users in a User Group',
    successDescription: 'Standard success response when used with a user token',
  })
  .input(
    type({
      token: type('string'),
      'include_disabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      usergroup: type('string'),
    }),
  )
  .output(
    type({ ok: DefsOkTrueSchema, users: type(DefsUserIdSchema).array(), '+': 'reject' }).describe(
      'Schema for successful response from usergroups.users.list method',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
