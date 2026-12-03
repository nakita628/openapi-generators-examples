import { os } from '@orpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema, ObjsSubteamSchema } from '../components'

export const postUsergroupsUpdate = os
  .route({
    method: 'POST',
    path: '/usergroups.update',
    tags: ['usergroups'],
    description: 'Update an existing User Group',
    successDescription: 'Typical success response',
  })
  .output(
    type({ ok: DefsOkTrueSchema, usergroup: ObjsSubteamSchema, '+': 'reject' }).describe(
      'Schema for successful response from usergroups.update method',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
