import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.pipe(
      v.strictObject({ ok: DefsOkTrueSchema, usergroup: ObjsSubteamSchema }),
      v.description('Schema for successful response from usergroups.users.update method'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
