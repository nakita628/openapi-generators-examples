import { os } from '@orpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema, ObjsSubteamSchema } from '../components'

export const postUsergroupsUsersUpdate = os
  .route({
    method: 'POST',
    path: '/usergroups.users.update',
    tags: ['usergroups.users', 'usergroups'],
    description: 'Update the list of users for a User Group',
    successDescription: 'Typical success response',
  })
  .output(
    type({ ok: DefsOkTrueSchema, usergroup: ObjsSubteamSchema, '+': 'reject' }).describe(
      'Schema for successful response from usergroups.users.update method',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
