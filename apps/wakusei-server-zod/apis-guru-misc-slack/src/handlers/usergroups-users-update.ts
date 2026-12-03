import { os } from '@orpc/server'
import * as z from 'zod'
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
    z
      .strictObject({ ok: DefsOkTrueSchema, usergroup: ObjsSubteamSchema })
      .meta({ description: 'Schema for successful response from usergroups.users.update method' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
